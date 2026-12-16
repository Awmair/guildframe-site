"use client";

import { useRef, useState } from "react";
import { trackEvent } from "../components/lead-attribution";
import type { Tool } from "./catalog";
import {
  calculate,
  fieldsFor,
  initialValues,
  presetNotes,
  presets,
  validate,
  type Plan,
  type Values,
} from "./planners";

const formCategories: Record<string, string> = {
  "Board game": "Board game",
  "Book or comic": "Book or comic",
  Miniatures: "Miniatures or terrain",
  "Tabletop RPG": "Tabletop RPG",
  Hardware: "Tech or gadget",
  "Digital project": "Another creative project",
};
const deluxeCategories = ["Board game", "Book or comic", "Tabletop RPG", "Miniatures"];
function Output({ plan }: { plan: Plan }) {
  const { bar } = plan;
  return (
    <>
      <p className="tk-label">{plan.headline}</p>
      <strong className={"tk-number" + (plan.metric.length > 9 ? " tk-compact" : "")}>{plan.metric}</strong>
      <p>{plan.detail}</p>
      {bar && (
        <div className="tk-bar" aria-hidden="true">
          <span style={{ width: (bar.value / bar.total) * 100 + "%" }} />
          {bar.target !== undefined && bar.target <= bar.total && (
            <i style={{ left: (bar.target / bar.total) * 100 + "%" }} />
          )}
        </div>
      )}
      <dl>
        {plan.lines.map(([k, v], i) => (
          <div key={i}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {plan.bullets?.length ? (
        <ol>
          {plan.bullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      ) : null}
      <p className="tk-advice">{plan.next}</p>
    </>
  );
}

export function Planner({ tool }: { tool: Tool }) {
  const { key } = tool;
  const [preset, setPreset] = useState(0);
  const [values, setValues] = useState<Values>(() => initialValues(key));
  const [notice, setNotice] = useState("");
  const [showBrief, setShowBrief] = useState(false);
  const started = useRef(false);
  const previous = useRef("");
  const previousCategory = useRef("");
  const groups = fieldsFor(key, values, preset);
  const errors = validate(key, values, preset);
  const plan = Object.keys(errors).length ? null : calculate(key, values);
  const event = (name: string) => trackEvent(name, { tool: tool.slug }, { dedupeKey: tool.slug });
  const brief = plan
    ? [
        tool.title,
        ...(key === "deluxe" ? [presetNotes[preset]] : []),
        "",
        ...groups.flatMap((g) => [
          g.title,
          ...g.fields.map(
            (f) =>
              f.label +
              " = " +
              (f.type === "check"
                ? values[f.id]
                  ? "Done"
                  : "Open"
                : (values[f.id] ?? f.initial).trim() || "To confirm"),
          ),
          "",
        ]),
        plan.headline + " = " + plan.metric,
        plan.detail,
        ...plan.lines.map(([k, v]) => k + " = " + v),
        ...(plan.bullets ?? []).map((line, i) => i + 1 + ". " + line),
        plan.next,
      ].join("\n")
    : "";
  function edit(id: string, value: string) {
    if (!started.current) {
      event("tool_start");
      started.current = true;
    }
    setNotice("");
    setValues((old) => {
      const updated = { ...old, [id]: value };
      // Category-specific proof must be checked again after a category change.
      if (id === "genre") for (const task of ["task0", "task1", "task2"]) updated[task] = "";
      return updated;
    });
  }
  function reset(index: number) {
    setPreset(index);
    setValues(initialValues(key, index));
    setNotice("");
    setShowBrief(false);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = tool.slug + ".txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    event("tool_download");
    setNotice("Your brief is ready to save.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      event("tool_copy");
      setNotice("Brief copied.");
    } catch {
      setShowBrief(true);
      setNotice("Select the text below to copy your brief.");
    }
  }
  function prefill() {
    const form = document.querySelector<HTMLFormElement>("#start-project form");
    const note = form?.elements.namedItem("message");
    const service = form?.elements.namedItem("service_interest");
    if (!(note instanceof HTMLTextAreaElement)) {
      setShowBrief(true);
      setNotice("Copy your brief and email it to Guildframe using the link below.");
      return false;
    }
    if (form?.querySelector("button[type=submit]:disabled,button[aria-busy=true]")) {
      setNotice("An enquiry is already pending or sent. You can still copy or download this brief.");
      return false;
    }
    if (note.value.trim() && note.value !== previous.current) {
      setNotice("We kept your existing message. Copy the brief to add it manually.");
      setShowBrief(true);
      return false;
    }
    note.value = tool.ask + "\n\n" + brief;
    previous.current = note.value;
    if (service instanceof HTMLSelectElement && !service.value)
      service.value = key === "ready" ? "Full launch planning and support" : "Campaign copy and design";
    const category = form?.elements.namedItem("game_category");
    if (
      category instanceof HTMLSelectElement &&
      (!category.value || category.value === previousCategory.current)
    ) {
      const project =
        key === "ready"
          ? values.genre
          : key === "deluxe"
            ? deluxeCategories[preset]
            : { stl: "Miniatures", print: "Book or comic", rpg: "Tabletop RPG", proof: "Hardware" }[key];
      category.value = formCategories[project] ?? "";
      previousCategory.current = category.value;
    }
    note.setSelectionRange(0, 0);
    note.focus({ preventScroll: true });
    event("tool_brief_added");
    setNotice("Brief added. Review your message before sending.");
    return true;
  }
  return (
    <div className="tk-grid" data-clarity-mask="true">
      <section className="tk-inputs" aria-label="Your project">
        <div className="tk-actions">
          <span className="tk-label">{key === "ready" ? "Your checklist" : "Edit the example"}</span>
          <button type="button" onClick={() => reset(preset)}>
            Reset
          </button>
        </div>
        {key === "deluxe" && (
          <label className="tk-choice">
            Load a new example
            <select
              value={preset}
              onChange={(e) => {
                if (!started.current) {
                  event("tool_start");
                  started.current = true;
                }
                reset(Number(e.target.value));
              }}
            >
              {presets.map((s, i) => (
                <option key={s} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        )}
        {key === "deluxe" && <p className="tk-note">{presetNotes[preset]}</p>}
        {groups.map((group, i) => (
          <fieldset key={i}>
            <legend>{group.title}</legend>
            {group.fields.map((f) => {
              const value = values[f.id] ?? f.initial;
              const props = {
                id: "input-" + f.id,
                "aria-invalid": !!errors[f.id],
                "aria-describedby": errors[f.id] ? "error-" + f.id : undefined,
              };
              return (
                <div className="tk-field" key={f.id}>
                  <label className={"tk-control tk-" + f.type}>
                    <span>{f.label}</span>
                    {f.type === "select" ? (
                      <select {...props} value={value} onChange={(e) => edit(f.id, e.target.value)}>
                        {f.options?.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : f.type === "check" ? (
                      <input
                        {...props}
                        type="checkbox"
                        checked={!!value}
                        onChange={(e) => edit(f.id, e.target.checked ? "yes" : "")}
                      />
                    ) : (
                      <input
                        {...props}
                        type={f.type}
                        inputMode={f.type === "number" ? (f.step === 1 ? "numeric" : "decimal") : undefined}
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        maxLength={f.type === "text" ? 120 : undefined}
                        autoComplete="off"
                        placeholder={f.type === "text" ? "Optional" : undefined}
                        value={value}
                        onChange={(e) => edit(f.id, e.target.value)}
                      />
                    )}
                  </label>
                  {errors[f.id] && (
                    <p className="tk-error" id={"error-" + f.id}>
                      {errors[f.id]}
                    </p>
                  )}
                </div>
              );
            })}
          </fieldset>
        ))}
        <p className="tk-note">
          {["rpg", "print", "deluxe"].includes(key)
            ? "Use USD and replace sample prices and fees with your own estimates. "
            : ""}
          Your inputs stay on this page. Download your brief before leaving.
        </p>
        {plan ? (
          <a className="tk-jump" href="#your-plan">
            View my result ↓
          </a>
        ) : (
          <a className="tk-jump" href={"#input-" + Object.keys(errors)[0]}>
            Fix the first highlighted field ↑
          </a>
        )}
      </section>
      <section className="tk-output" id="your-plan" aria-label="Your result" tabIndex={-1}>
        <span className="sr-only" role="status">
          {plan ? plan.headline + " " + plan.metric + ". " + plan.detail : "Check the highlighted fields."}
        </span>
        <div>{plan ? <Output plan={plan} /> : <p>Check the highlighted fields to see your result.</p>}</div>
        {plan && (
          <>
            <div className="tk-actions">
              <button type="button" onClick={download}>
                Download brief ↓
              </button>
              <button type="button" onClick={copy}>
                Copy brief
              </button>
            </div>
            <button
              type="button"
              className="tk-toggle"
              aria-expanded={showBrief}
              onClick={() => setShowBrief(!showBrief)}
            >
              {showBrief ? "Hide brief" : "Preview brief"}
            </button>
            {showBrief && (
              <textarea
                readOnly
                aria-label="Project brief"
                value={brief}
                rows={9}
                onFocus={(e) => e.target.select()}
              />
            )}
            <p className="tk-note" role="status">
              {notice}
            </p>
            <div className="tk-quote">
              <h2>Want help with your campaign?</h2>
              <p>Add your brief to the enquiry form, review the details and send it when you’re ready.</p>
              <a
                className="w-btn w-btn--coral"
                href="#start-project"
                data-analytics-event="quote_click"
                data-analytics-location={tool.slug}
                onClick={(e) => {
                  if (!prefill()) e.preventDefault();
                }}
              >
                Add brief to enquiry ↓
              </a>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
