"use client";

import { useState } from "react";
import styles from "./KickstarterFeeCalculator.module.css";

// Processing fixed charges in local cents. Each local fee page is linked in the tool.
// These schedules share a threshold of 10 units. Last checked on 12 December 2026.
const schedules = {
  US: { name: "United States", currency: "USD", standard: 30, small: 8 },
  GB: { name: "United Kingdom", currency: "GBP", standard: 30, small: 8 },
  CA: { name: "Canada", currency: "CAD", standard: 40, small: 10 },
  AU: { name: "Australia", currency: "AUD", standard: 45, small: 12 },
  DE: { name: "Germany", currency: "EUR", standard: 30, small: 8 },
};
type Country = keyof typeof schedules;
type Tier = { amount: string; backers: string };
const example: Tier[] = [{ amount: "50", backers: "200" }];

function estimate(tiers: Tier[], country: Country) {
  const { standard, small } = schedules[country];
  let gross = 0;
  let processing = 0;
  let payments = 0;
  for (const { amount, backers } of tiers) {
    const cents = Math.round(Number(amount) * 100);
    const count = Number(backers);
    if (!/^\d+(\.\d{1,2})?$/.test(amount) || cents < 100 || cents > 100000000 ||
        !/^\d+$/.test(backers) || count < 1 || count > 1000000) return null;
    // Round the percentage to a cent at payment level, not across the entire mix.
    const fee = cents < 1000 ? Math.round(cents * 5 / 100) + small : Math.round(cents * 3 / 100) + standard;
    gross += cents * count;
    processing += fee * count;
    payments += count;
  }
  const platform = Math.round(gross * 5 / 100);
  return { gross, payments, platform, processing, payout: gross - platform - processing };
}

export function KickstarterFeeCalculator() {
  const [country, setCountry] = useState<Country>("US");
  const [tiers, setTiers] = useState(example);
  const schedule = schedules[country];
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: schedule.currency });
  const money = (cents: number) => formatter.format(cents / 100);
  const result = estimate(tiers, country);

  function change(index: number, name: keyof Tier, value: string) {
    setTiers(rows => rows.map((row, n) => n === index ? { ...row, [name]: value } : row));
  }

  return (
    <div className={styles.tool} role="group" aria-labelledby="fee-calculator">
      <label>Project country and currency
        <select value={country} onChange={e => setCountry(e.target.value as Country)}>
          {Object.entries(schedules).map(([key, rate]) =>
            <option key={key} value={key}>{rate.name} ({rate.currency})</option>)}
        </select>
      </label>
      <div className={styles.note}>
        <a href={`https://www.kickstarter.com/help/fees?country=${country}`}>Kickstarter’s {schedule.name} rates</a>
        {" "}include a 5% platform fee. Processing is 3% plus {money(schedule.standard)} per payment,
        or 5% plus {money(schedule.small)} below {money(1000)}. Changing country keeps your numbers in the new currency.
      </div>
      {tiers.map((tier, index) =>
        <div className={styles.row} role="group" aria-label={`Tier ${index + 1}`} key={index}>
          <label>Pledge ({schedule.currency})
            <input type="number" min="1" max="1000000" step="0.01" inputMode="decimal" value={tier.amount}
              onChange={e => change(index, "amount", e.target.value)} />
          </label>
          <label>Backers
            <input type="number" min="1" max="1000000" step="1" inputMode="numeric" value={tier.backers}
              onChange={e => change(index, "backers", e.target.value)} />
          </label>
          {tiers.length > 1 && <button type="button" aria-label={`Remove tier ${index + 1}`}
            onClick={() => setTiers(rows => rows.filter((_, n) => n !== index))}>Remove</button>}
        </div>
      )}
      <div className={styles.actions}>
        {tiers.length < 8 && <button type="button" onClick={() => setTiers([...tiers, { amount: "5", backers: "10" }])}>Add a tier</button>}
        <button type="button" onClick={() => { setCountry("US"); setTiers(example); }}>Reset example</button>
      </div>
      <div role="status" aria-atomic="true" className={styles.result}>
        {result ? <>
          <div><span>Collected across {result.payments.toLocaleString("en-US")} {result.payments === 1 ? "pledge" : "pledges"}</span><span>{money(result.gross)}</span></div>
          <div><span>Kickstarter fee</span><span>{money(result.platform)}</span></div>
          <div><span>Payment processing</span><span>{money(result.processing)}</span></div>
          <div><span>Estimated payout</span><span>{money(result.payout)}</span></div>
        </> : "Use amounts from 1 to 1,000,000 with up to two decimal places, and whole backer counts from 1 to 1,000,000."}
      </div>
      <div className={styles.note}>Assumes successful funding and one collected payment per backer.
        Includes no taxes, failed charges, refunds, later payments or project costs. Processor rounding can vary.</div>
      <noscript>Enable JavaScript to edit these estimates. The worked examples below show the calculation.</noscript>
    </div>
  );
}
