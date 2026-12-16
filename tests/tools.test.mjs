import assert from "node:assert/strict";
import test from "node:test";
import { tools } from "../app/tools/catalog.ts";
import { calculate, fieldsFor, initialValues, presets, validate } from "../app/tools/planners.ts";

function result(key, edits = {}) {
  const v = { ...initialValues(key), ...edits };
  assert.deepEqual(validate(key, v), {});
  const plan = calculate(key, v);
  assert.doesNotMatch(JSON.stringify(plan), /NaN|Infinity|undefined/);
  return { ...plan, rows: Object.fromEntries(plan.lines) };
}

for (const { key } of tools)
  test(key + " starts valid and rejects invalid numbers", () => {
    result(key);
    const v = initialValues(key);
    for (const { fields } of fieldsFor(key, v))
      for (const f of fields.filter((f) => f.type === "number")) {
        for (const bad of ["", "-1", "1.001", String(f.max + 1), ...(f.step === 1 ? ["0.1"] : [])])
          assert.ok(validate(key, { ...v, [f.id]: bad })[f.id], f.id);
      }
  });

test("deluxe quotes include unsold kits, fees and delivery", () => {
  for (const i of presets.keys()) assert.deepEqual(validate("deluxe", initialValues("deluxe", i), i), {});
  const p = result("deluxe");
  assert.equal(p.metric, "180");
  assert.equal(p.rows["Upgrade balance"], "$400.00");
  assert.match(p.next, /\$22\.83/);
  assert.equal(result("deluxe", { sold: "0" }).rows["Upgrade balance"], "-$3,600.00");
  assert.equal(result("deluxe", { setup: "0", minimum: "0", premium: "1" }).metric, "Out of reach");
  assert.ok(validate("deluxe", { ...initialValues("deluxe"), sold: "601" }).sold);
});

test("first break even count covers the full bill and one fewer does not", () => {
  let seed = 74;
  const draw = (n) => (seed = (seed * 16807) % 2147483647) % n;
  for (let i = 0; i < 1000; i++) {
    const p = draw(5000),
      k = draw(2000),
      m = draw(100),
      d = draw(800),
      f = draw(20000),
      r = draw(1700);
    const v = {
      ...initialValues("deluxe"),
      premium: String(p / 100),
      unit: String(k / 100),
      minimum: String(m),
      pack: String(d / 100),
      setup: String(f / 100),
      fees: String(r / 100),
    };
    const covers = (x) => x * p * (10000 - r) >= (Math.max(m, x) * k + f + x * d) * 10000;
    const n = calculate("deluxe", v).bar.target;
    if (n === undefined) assert.ok(!covers(Math.max(m, 1)) && p * (10000 - r) <= (k + d) * 10000);
    else assert.ok(covers(n) && (n === 1 || !covers(n - 1)));
  }
});

test("editions use separate printer minimums, freight and carton rounding", () => {
  const p = result("print");
  assert.equal(p.metric, "$3,720.00");
  assert.equal(p.rows["Collector order"], "100 copies");
  assert.equal(p.rows["Per promised copy"], "$20.63");
  assert.equal(p.rows["Standard cartons"], "17 at up to 204 kg total");
  assert.equal(result("print", { copies0: "0" }).metric, "$1,650.00");
  assert.ok(validate("print", { ...initialValues("print"), copies0: "0", copies1: "0" }).copies0);
});

test("PDF delivery includes every tier, printing applies only to physical pledges", () => {
  const p = result("rpg");
  assert.match(p.detail, /450 PDF deliveries and 200 parcels/);
  assert.equal(p.rows["Gross pledges"], "$14,550.00");
  assert.equal(p.metric, "$3,396.00");
  assert.equal(result("rpg", { n1: "0", n2: "0" }).rows["Books to print"], "0");
  assert.equal(result("rpg", { n0: "1", n1: "0", n2: "0" }).headline, "Projected shortfall");
});

test("merchant rights and shipped tiers stay optional", () => {
  assert.match(result("stl").detail, /48 model versions/);
  const p = result("stl", { rights: "For a fixed term", physical: "Prints only" });
  assert.equal(p.metric, "3");
  assert.match(p.rows["Merchant tier"], /12 months/);
  assert.match(p.rows["Shipped tier"], /No files/);
  const v = { ...initialValues("stl"), rights: "For a fixed term", months: "0", tested: "25" };
  assert.ok(validate("stl", v).months && validate("stl", v).tested);
  assert.equal(validate("stl", { ...v, rights: "No" }).months, undefined);
});

test("hardware renders and unmeasured performance need evidence", () => {
  const p = result("proof", {
    functionEvidence: "Render only",
    performance: "Battery life",
    performanceEvidence: "Working demo",
  });
  assert.equal(p.metric, "2 of 2");
  assert.equal(
    result("proof", { stage: "Concept only", functionEvidence: "Working demo" }).rows["Main function"],
    "Hold claim",
  );
  assert.equal(result("proof", { functionEvidence: "Working demo" }).metric, "0 of 1");
  assert.ok(validate("proof", { ...initialValues("proof"), function: "  " }).function);
});

test("launch priorities depend on category and unfinished essentials", () => {
  assert.match(result("ready", { genre: "Hardware" }).bullets[0], /prototype/);
  const checked = Object.fromEntries(Array.from({ length: 10 }, (_, i) => ["task" + i, "yes"]));
  assert.equal(result("ready", checked).metric, "10 of 10");
  assert.equal(result("ready", { ...checked, task1: "" }).rows["Open essentials"], "1");
});

test("campaign totals accept supplier quotes above ten thousand dollars", () => {
  assert.equal(result("rpg", { fixed: "25000" }).metric, "$16,204.00");
  assert.equal(result("print", { freight0: "20000" }).metric, "$23,480.00");
  assert.equal(result("deluxe", { setup: "25000" }).metric, "2,500");
});
test("measured dimensions count as evidence and a render needs a finish sample", () => {
  const p = result("proof", {
    size: "12 cm",
    sizeEvidence: "Measured test",
    finish: "Matte",
    finishEvidence: "Render only",
  });
  assert.equal(p.rows["Size or fit"], "Review evidence");
  assert.match(p.bullets.at(-1), /intended finish/);
});
test("advice reflects the selected tiers and singular quantities", () => {
  const p = result("rpg", { n0: "0", n1: "1", n2: "0" });
  assert.equal(p.detail, "1 PDF delivery and 1 parcel.");
  assert.doesNotMatch(result("rpg", { n1: "0", n2: "0" }).next, /print minimum/);
  assert.doesNotMatch(result("rpg", { n2: "0" }).next, /game master/);
  const tier = result("stl", { months: "1", rights: "For a fixed term", scale: "1:56 scale." }).rows[
    "Merchant tier"
  ];
  assert.match(tier, /1 month from delivery/);
  assert.doesNotMatch(tier, /\.\./);
});
