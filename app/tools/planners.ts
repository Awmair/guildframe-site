import type { Key } from "./catalog";

export type Values = Record<string, string>;
type Line = [string, string];
export type Plan = {
  headline: string;
  metric: string;
  detail: string;
  lines: Line[];
  next: string;
  bullets?: string[];
  bar?: { value: number; total: number; target?: number };
};
type Field = {
  id: string;
  label: string;
  initial: string;
  type: "number" | "select" | "text" | "check";
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
};
type Group = { title: string; fields: Field[] };
const number = (id: string, label: string, value: number, min = 0, max = 100000, step = 1): Field => ({
  id,
  label,
  type: "number",
  initial: String(value),
  min,
  max,
  step,
});
const money = (id: string, label: string, value: number) => number(id, label + " ($)", value, 0, 10000, 0.01);
const projectCost = (id: string, label: string, value: number) =>
  number(id, label + " ($)", value, 0, 10000000, 0.01);
const choice = (id: string, label: string, options: string[]): Field => ({
  id,
  label,
  initial: options[0],
  type: "select",
  options,
});
const text = (id: string, label: string, initial = ""): Field => ({ id, label, initial, type: "text" });
const fees = number("fees", "Estimated fees (%)", 8, 0, 99.99, 0.01);
const upgrades = [
  ["Metal coins", 600, 200, 25, 10, 300, 600, 3],
  ["Collector slipcase", 400, 90, 18, 7, 200, 250, 2],
  ["GM screen", 350, 110, 20, 6, 150, 350, 2],
  ["Scenic bases", 500, 125, 32, 9, 250, 650, 4],
] as const;
export const presets = upgrades.map((row) => row[0]);
export const presetNotes = [
  "Keep the same base game. Show how many metal coins replace the standard tokens and check the packed weight.",
  "Use one book printing. Compare the book alone with the slipcase and include corner protection in delivery.",
  "Use one rulebook printing. Show both sides of the game master screen and name the rules edition.",
  "Use the same miniatures in both tiers. List the scenic base sizes and include the mould in setup.",
];
const proofRows = [
  ["function", "Main function", "Film the complete task in one continuous shot."],
  ["size", "Size or fit", "Show the unit next to a ruler or the product it must fit."],
  [
    "performance",
    "Measured performance",
    "Show the test setup, conditions and reading in the same sequence.",
  ],
  [
    "finish",
    "Finish and included parts",
    "Lay out the parts in the box. Label any sample finishes that could change.",
  ],
];
const evidence = ["Missing", "Render only", "Photo", "Working demo", "Measured test"];
const genres: Record<string, string[]> = {
  "Board game": [
    "Run a blind playtest with the current rules",
    "Get a factory quote for the full minimum order",
    "Check the packed game weight and delivery zones",
  ],
  "Book or comic": [
    "Review a sample spread and print proof",
    "Confirm trim, page count and printer minimum",
    "Test packaging and price postage for each edition",
  ],
  Miniatures: [
    "Test print a model from each file set",
    "Confirm sculpt rights, licensing and production costs",
    "Test file access and any physical packing plan",
  ],
  "Tabletop RPG": [
    "Playtest a sample adventure",
    "Quote editing, art and any print minimum",
    "Test PDF access and any physical delivery plan",
  ],
  Hardware: [
    "Record the working prototype doing the main task",
    "Confirm tooling, assembly and component costs",
    "Confirm testing requirements and delivery estimates",
  ],
  "Digital project": [
    "Test a working sample with a new user",
    "Budget for production and support",
    "Test download access and file updates",
  ],
  "Other product": [
    "Show a working sample to a prospective backer",
    "Confirm a supplier quote and minimum order",
    "Test packaging and check delivery costs",
  ],
};
export function fieldsFor(key: Key, v: Values = {}, preset = 0): Group[] {
  switch (key) {
    case "deluxe": {
      const [name, backers, sold, price, cost, min, setup, pack] = upgrades[preset];
      return [
        {
          title: name,
          fields: [
            number("backers", "Expected paid backers", backers, 1),
            number("sold", "Backers choosing deluxe", sold),
            money("premium", "Extra pledge per upgrade", price),
          ],
        },
        {
          title: "Supplier quote",
          fields: [
            money("unit", "Cost per kit", cost),
            number("minimum", "Minimum kits to order", min),
            projectCost("setup", "Setup cost", setup),
            money("pack", "Extra delivery per upgrade", pack),
            fees,
          ],
        },
      ];
    }
    case "print":
      return [
        {
          title: "Shared print specification",
          fields: [
            number("pages", "Interior pages", 144, 1, 10000),
            text("trim", "Trim size", "6 × 9 inches"),
            number("spares", "Spare copies (%)", 5, 0, 100, 0.01),
          ],
        },
        ...["Standard", "Collector"].map((title, i) => ({
          title: title + " edition",
          fields: [
            text("binding" + i, "Binding and finish", i ? "Hardback with foil" : "Paperback"),
            number("copies" + i, "Copies promised", i ? 80 : 320),
            number("min" + i, "Printer minimum", i ? 100 : 300),
            money("unit" + i, "Cost per copy", i ? 12 : 5),
            projectCost("setup" + i, "Setup cost", i ? 300 : 150),
            projectCost("freight" + i, "Freight for the run", i ? 150 : 240),
            number("carton" + i, "Books per carton", i ? 10 : 20, 1, 1000),
            number("weight" + i, "Full carton weight (kg)", i ? 9 : 12, 0.01, 1000, 0.01),
          ],
        })),
      ];
    case "rpg":
      return [
        ...["PDF only", "Book and PDF", "Game master bundle"].map((title, i) => ({
          title,
          fields: [
            number("n" + i, "Paid backers", [250, 140, 60][i]),
            money("price" + i, "Pledge per backer", [15, 45, 75][i]),
          ],
        })),
        {
          title: "Costs",
          fields: [
            number("minimum", "Minimum books", 250),
            money("unit", "Printing per book", 11),
            money("kit", "Accessory kit per bundle", 14),
            money("pack", "Delivery per physical pledge", 5),
            projectCost("fixed", "Total fixed costs", 5400),
            fees,
          ],
        },
      ];
    case "stl":
      return [
        {
          title: "Digital collection",
          fields: [
            number("models", "Distinct sculpts", 12, 1, 1000),
            number("poses", "Poses per sculpt", 2, 1, 100),
            text("scale", "Scale or dimensions", "32 mm"),
            choice("format", "Files included", ["STL", "STL and 3MF", "STL and Lychee project"]),
            choice("support", "Supports", ["Both versions", "Supported only", "Unsupported only"]),
            number("tested", "Poses test printed", 0),
          ],
        },
        {
          title: "Print permissions",
          fields: [
            choice("rights", "Allow sales of physical prints?", [
              "No",
              "For a fixed term",
              "Without an end date",
            ]),
            ...(v.rights === "For a fixed term"
              ? [number("months", "Months from file delivery", 12, 1, 120)]
              : []),
            choice("physical", "Offer a shipped set?", ["No", "Prints only", "Prints plus personal files"]),
          ],
        },
      ];
    case "proof":
      return [
        {
          title: "Prototype",
          fields: [
            choice("stage", "What can you show?", ["Working sample", "Appearance model", "Concept only"]),
          ],
        },
        ...proofRows.map(([id, label]) => ({
          title: label,
          fields: [
            text(id, "Claim to demonstrate", id === "function" ? "Folds flat with one hand" : ""),
            choice(id + "Evidence", "Best evidence available", evidence),
          ],
        })),
      ];
    case "ready": {
      const [sample, quote, delivery] = genres[v.genre] ?? genres["Board game"];
      const checks = [
        sample,
        quote,
        delivery,
        "Check the funding goal against fees, production and a reserve",
        "Show exactly what each reward includes and when it arrives",
        "Read the campaign page on a phone and fix unclear graphics",
        "Test the signup page and send a preview to interested backers",
        "Estimate launch day pledges from your own audience data",
        "Leave time for platform review and revisions",
        "Assign someone to answer questions and post the first update",
      ];
      const tasks = checks.map((label, i): Field => ({ id: "task" + i, label, initial: "", type: "check" }));
      return [
        { title: "Project", fields: [choice("genre", "Campaign category", Object.keys(genres))] },
        { title: "Essentials", fields: tasks.slice(0, 4) },
        { title: "Page and audience", fields: tasks.slice(4, 8) },
        { title: "Launch day", fields: tasks.slice(8) },
      ];
    }
  }
}

export function initialValues(key: Key, preset = 0): Values {
  return Object.fromEntries(
    fieldsFor(key, {}, preset).flatMap((g) => g.fields.map((f) => [f.id, f.initial])),
  );
}
export function validate(key: Key, v: Values, preset = 0) {
  const errors: Values = {};
  for (const { fields } of fieldsFor(key, v, preset))
    for (const f of fields) {
      const value = v[f.id] ?? f.initial;
      if (f.type === "number") {
        const n = Number(value);
        if (
          !/^(?:\d+|\d*\.\d{1,2})$/.test(value) ||
          n < f.min! ||
          n > f.max! ||
          (f.step === 1 && !Number.isInteger(n))
        )
          errors[f.id] =
            "Enter " +
            (f.step === 1 ? "a whole number" : "a number with up to two decimals") +
            " from " +
            f.min +
            " to " +
            f.max +
            ".";
      }
    }
  if (key === "deluxe" && +v.sold > +v.backers) errors.sold = "Use no more than the total number of backers.";
  if (key === "stl" && +v.tested > +v.models * +v.poses)
    errors.tested = "Count each pose once, across all sculpts.";
  if (key === "proof" && !proofRows.some(([id]) => v[id].trim()))
    errors.function = "Describe at least one claim.";
  if (key === "print" && +v.copies0 + +v.copies1 === 0)
    errors.copies0 = "Enter copies for at least one edition.";
  if (key === "rpg" && +v.n0 + +v.n1 + +v.n2 === 0) errors.n0 = "Enter backers for at least one reward.";
  return errors;
}
const count = (x: number) => x.toLocaleString("en-US");
const quantity = (n: number, one: string, many = one + "s") => count(n) + " " + (n === 1 ? one : many);
const usd = (x: number) => (x / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const cents = (x: string) => Math.round(Number(x) * 100);
const share = (n: number, total: number) => {
  if (n > 0 && n * 1000 < total) return "Less than 0.1%";
  if (n < total && (total - n) * 1000 < total) return "Over 99.9%";
  return ((100 * n) / total).toFixed(1) + "%";
};
export function calculate(key: Key, v: Values): Plan {
  const c = (id: string) => cents(v[id]);
  switch (key) {
    case "deluxe": {
      const total = +v.backers,
        sold = +v.sold,
        min = +v.minimum,
        kit = c("unit"),
        setup = c("setup");
      // Use basis points until the last step. The supplier bill is flat up to the minimum.
      const keep = 10000 - c("fees"),
        net = c("premium") * keep,
        available = net - c("pack") * 10000;
      const fixed = (setup + min * kit) * 10000,
        margin = available - kit * 10000;
      let target: number | undefined;
      if (min > 0 && available > 0 && min * available >= fixed)
        target = Math.max(1, Math.ceil(fixed / available));
      else if (margin > 0) target = Math.max(1, Math.ceil((setup * 10000) / margin));
      else if (margin === 0 && setup === 0) target = Math.max(1, min);
      const qty = Math.max(min, sold),
        bill = qty * kit,
        other = setup + sold * c("pack");
      const revenue = Math.floor((sold * net) / 10000);
      return {
        headline: "Upgrades to break even",
        metric: target ? count(target) : "Out of reach",
        detail: !target
          ? "This price cannot cover the extra costs."
          : target > total
            ? "More than your entire forecast of " + quantity(total, "backer") + "."
            : share(target, total) + " of your " + quantity(total, "paid backer") + ".",
        bar: { value: sold, total, target },
        lines: [
          ["Planned upgrades", count(sold)],
          ["Extra pledges after fees", usd(revenue)],
          ["Order for " + quantity(qty, "kit"), usd(bill)],
          ["Setup and extra delivery", usd(other)],
          ["Kits left over", count(qty - sold)],
          ["Upgrade balance", usd(revenue - bill - other)],
        ],
        next: sold
          ? "At this volume the minimum extra pledge is " +
            usd(Math.ceil(((bill + other) * 10000) / (sold * keep))) +
            ". Check the packed weight before publishing your upgrade price."
          : "The factory minimum and setup still apply with zero upgrades. If you drop the tier, remove those costs too.",
      };
    }
    case "print": {
      let spend = 0,
        units = 0,
        promised = 0;
      const lines: Line[] = [];
      const perBook: number[] = [];
      for (const [i, label] of ["Standard", "Collector"].entries()) {
        const n = +v["copies" + i],
          need = n + Math.ceil((n * c("spares")) / 10000);
        const qty = n ? Math.max(need, +v["min" + i]) : 0;
        const price = n ? qty * c("unit" + i) + c("setup" + i) + c("freight" + i) : 0;
        units += qty;
        spend += price;
        promised += n;
        if (n) {
          lines.push(
            [label + " order", quantity(qty, "copy", "copies")],
            ["Spares / extra stock", count(need - n) + " / " + count(qty - need)],
            [label + " cost", usd(price)],
            ["Per promised copy", usd(price / n)],
          );
          const cartons = Math.ceil(qty / Number(v["carton" + i]));
          lines.push([
            label + " cartons",
            count(cartons) + " at up to " + count((cartons * c("weight" + i)) / 100) + " kg total",
          ]);
          perBook.push(Math.round(price / n));
        } else lines.push([label, "No run"]);
      }
      return {
        headline: "Total print and freight",
        metric: usd(spend),
        detail:
          quantity(units, "book") + " for " + quantity(promised, "promised copy", "promised copies") + ".",
        lines,
        next:
          perBook.length === 2 && perBook[1] === perBook[0]
            ? "Both editions cost the same per promised copy to the nearest cent. Check the postage difference."
            : perBook.length === 2
              ? "Collector cost per promised copy is " +
                usd(Math.abs(perBook[1] - perBook[0])) +
                (perBook[1] < perBook[0] ? " lower" : " higher") +
                " than standard. Check the postage difference too."
              : "Confirm this quantity with your printer. The edition with no promised copies has no order or setup charge.",
      };
    }
    case "rpg": {
      const print = +v.n1 + +v.n2,
        books = print ? Math.max(print, +v.minimum) : 0,
        total = print + +v.n0;
      const gross = [0, 1, 2].reduce((sum, i) => sum + c("price" + i) * Number(v["n" + i]), 0);
      const fees = Math.ceil((gross * c("fees")) / 10000);
      const production = books * c("unit") + c("kit") * Number(v.n2),
        delivery = print * c("pack");
      const balance = gross - fees - production - delivery - c("fixed");
      return {
        headline: balance < 0 ? "Projected shortfall" : "Cash after listed costs",
        metric: usd(Math.abs(balance)),
        detail: quantity(total, "PDF delivery", "PDF deliveries") + " and " + quantity(print, "parcel") + ".",
        bar: { value: print, total },
        lines: [
          ["Physical pledges", share(print, total)],
          ["Books to print", count(books)],
          ["Spare books", count(books - print)],
          ["Accessory kits", count(+v.n2)],
          ["Gross pledges", usd(gross)],
          ["Estimated fees", usd(fees)],
          ["Books and kits", usd(production)],
          ["Delivery and fixed costs", usd(delivery + c("fixed"))],
        ],
        next: !print
          ? balance < 0
            ? "Check your PDF price and fixed costs. Remove any printing expenses from the digital budget."
            : "This mix only needs digital delivery. Remove any print setup costs included in your fixed budget."
          : balance < 0
            ? "Review the print minimum and reward prices before committing to this mix."
            : +v.n2
              ? "Check the packed cost of the game master bundle separately. Confirm who pays any postage difference."
              : "Check the packed book weight and confirm postage for each delivery zone.",
      };
    }
    case "stl": {
      const poses = +v.models * +v.poses,
        left = poses - Number(v.tested),
        sales = v.rights !== "No";
      const files =
        quantity(poses, "pose") +
        ", " +
        (v.scale.trim().replace(/\.+$/, "") || "scale to confirm") +
        ". " +
        v.format +
        ". " +
        (v.support === "Both versions" ? "Supported and unsupported" : v.support) +
        ".";
      const lines: Line[] = [["Personal tier", files + " Print for personal use only."]];
      if (sales)
        lines.push([
          "Merchant tier",
          files +
            " Sell physical prints " +
            (v.rights === "For a fixed term"
              ? "for " + quantity(Number(v.months ?? 12), "month") + " from delivery"
              : "without a set end date") +
            ". No file resale.",
        ]);
      if (v.physical !== "No")
        lines.push([
          "Shipped tier",
          "One print of each pose. " +
            (v.physical === "Prints only" ? "No files included." : "Personal files included."),
        ]);
      return {
        headline: "Reward tiers",
        metric: String(lines.length),
        detail:
          quantity(poses * (v.support === "Both versions" ? 2 : 1), "model version") +
          " before file formats.",
        lines,
        bullets: [
          left
            ? left === 1
              ? "One pose still needs a test print."
              : count(left) + " poses still need a test print."
            : "All poses marked as tested. Photograph a representative print.",
          "Show a sample " +
            (v.support === "Both versions"
              ? "with and without supports"
              : v.support === "Supported only"
                ? "with supports"
                : "without supports") +
            ". Add a scale reference and a view of the full set.",
          sales
            ? "Confirm sales channels, attribution and the artist’s permission before offering print rights."
            : "State that commercial sales are excluded.",
          v.physical === "No"
            ? "Label the collection as a digital download."
            : "Weigh one packed set and add a delivery estimate.",
        ],
        next: "Show scale, support options and a sample print beside each reward.",
      };
    }
    case "proof": {
      const lines: Line[] = [],
        bullets: string[] = [];
      for (const [id, label, shot] of proofRows) {
        const claim = v[id].trim();
        if (!claim) continue;
        const source = v[id + "Evidence"];
        const usable =
          v.stage !== "Concept only" &&
          (id === "finish" || id === "size" || v.stage === "Working sample") &&
          (id === "performance"
            ? source === "Measured test"
            : id === "function"
              ? source === "Working demo" || source === "Measured test"
              : source === "Photo" ||
                source === "Working demo" ||
                (id === "size" && source === "Measured test"));
        const status = usable
          ? "Review evidence"
          : v.stage === "Concept only" ||
              (v.stage !== "Working sample" && (id === "function" || id === "performance"))
            ? "Hold claim"
            : "Capture evidence";
        lines.push([label, status]);
        const direction =
          id === "finish" && source === "Render only"
            ? "Label the render as the intended finish. Capture the real sample before promising the final appearance."
            : shot;
        bullets.push(claim + " • " + status + ". " + direction);
      }
      const gaps = lines.filter(([, state]) => state !== "Review evidence").length;
      return {
        headline: "Claims needing evidence",
        metric: gaps + " of " + lines.length,
        detail: v.stage + ". Only claims you entered are assessed.",
        lines,
        bullets,
        next: gaps
          ? "Leave unsupported promises off the page until the evidence is ready."
          : "Review the original footage and test records against each claim before publishing.",
      };
    }
    case "ready": {
      const tasks = fieldsFor(key, v)
        .flatMap((g) => g.fields)
        .filter((f) => f.type === "check");
      const open = tasks.filter((t) => !v[t.id]),
        essential = tasks.slice(0, 4).filter((t) => !v[t.id]);
      return {
        headline: "Tasks complete",
        metric: tasks.length - open.length + " of " + tasks.length,
        detail: essential.length
          ? essential.length === 1
            ? "One essential check remains."
            : count(essential.length) + " essential checks remain."
          : open.length
            ? "Essentials covered. Finish your launch plan."
            : "All checks marked complete.",
        bar: { value: tasks.length - open.length, total: tasks.length },
        lines: [
          ["Project", v.genre],
          ["Open essentials", String(essential.length)],
        ],
        bullets: open.map((t) => t.label),
        next: open.length
          ? "Start with the first open task. Add an owner and a deadline to the downloaded plan."
          : "Send your page to someone new. Ask what they get, what it costs and when it arrives.",
      };
    }
  }
}
