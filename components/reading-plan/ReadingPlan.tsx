"use client";

import { useEffect, useMemo, useState } from "react";
import { Eyebrow } from "@/components/core/Eyebrow";
import { Button } from "@/components/core/Button";
import { OLD_TESTAMENT, NEW_TESTAMENT } from "@/data/reading-plan";

// First year the plan runs. After that the dates roll forward on their own.
const FIRST_YEAR = 2027;
// Translation used when a reading is opened on Bible Gateway.
const TRANSLATION = "ESV";

type PlanId = "whole-bible" | "old-testament" | "new-testament";
type Reading = { key: string; text: string };
type Day = { month: number; date: number; weekday: number; readings: Reading[] };

const PLANS: { id: PlanId; name: string; pace: string; detail: string }[] = [
  {
    id: "whole-bible",
    name: "Whole Bible",
    pace: "About 10 minutes a day",
    detail: "Old Testament every day, plus one New Testament chapter each weekday.",
  },
  {
    id: "old-testament",
    name: "Old Testament",
    pace: "About 8 minutes a day",
    detail: "Usually two or three chapters a day, Genesis through Malachi.",
  },
  {
    id: "new-testament",
    name: "New Testament",
    pace: "About 3 minutes a day",
    detail: "One chapter each weekday, Matthew through Revelation. Weekends are open to catch up.",
  },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function buildDays(year: number, plan: PlanId): Day[] {
  const days: Day[] = [];
  let ot = 0;
  let nt = 0;
  for (const d = new Date(year, 0, 1); d.getFullYear() === year; d.setDate(d.getDate() + 1)) {
    const month = d.getMonth();
    const date = d.getDate();
    const weekday = d.getDay();
    const isWeekday = weekday > 0 && weekday < 6;
    const leapDay = month === 1 && date === 29;
    const readings: Reading[] = [];

    if (!leapDay && ot < OLD_TESTAMENT.length) {
      if (plan !== "new-testament") readings.push({ key: `o${ot}`, text: OLD_TESTAMENT[ot] });
      ot += 1;
    }
    if (isWeekday && nt < NEW_TESTAMENT.length) {
      if (plan !== "old-testament") readings.push({ key: `n${nt}`, text: NEW_TESTAMENT[nt] });
      nt += 1;
    }
    days.push({ month, date, weekday, readings });
  }
  return days;
}

const readUrl = (text: string) =>
  `https://www.biblegateway.com/passage/?search=${encodeURIComponent(text)}&version=${TRANSLATION}`;

export function ReadingPlan() {
  const [plan, setPlan] = useState<PlanId>("whole-bible");
  const [year, setYear] = useState(FIRST_YEAR);
  const [month, setMonth] = useState(0);
  const [today, setToday] = useState<{ month: number; date: number } | null>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const now = new Date();
    const y = Math.max(FIRST_YEAR, now.getFullYear());
    setYear(y);
    if (now.getFullYear() === y) {
      setToday({ month: now.getMonth(), date: now.getDate() });
      setMonth(now.getMonth());
    }
    try {
      const saved = JSON.parse(localStorage.getItem(`brc-reading-${y}`) || "[]");
      if (Array.isArray(saved)) setDone(Object.fromEntries(saved.map((k) => [String(k), true])));
    } catch {}

    const fromHash = () => {
      const match = PLANS.find((p) => p.id === window.location.hash.slice(1));
      if (match) setPlan(match.id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const days = useMemo(() => buildDays(year, plan), [year, plan]);
  const active = PLANS.find((p) => p.id === plan)!;
  const all = days.flatMap((d) => d.readings);
  const readCount = all.filter((r) => done[r.key]).length;
  const percent = Math.floor((readCount / all.length) * 100);
  const feature = today ? days.find((d) => d.month === today.month && d.date === today.date)! : days[0];

  const choose = (id: PlanId) => {
    setPlan(id);
    try { window.history.replaceState(null, "", `#${id}`); } catch {}
  };

  const toggle = (key: string) => {
    const next = { ...done, [key]: !done[key] };
    setDone(next);
    try {
      localStorage.setItem(`brc-reading-${year}`, JSON.stringify(Object.keys(next).filter((k) => next[k])));
    } catch {}
  };

  const reading = (r: Reading) => (
    <span className="rp-reading" key={r.key}>
      <label className="rp-check">
        <input type="checkbox" checked={!!done[r.key]} onChange={() => toggle(r.key)} aria-label={`Mark ${r.text} as read`} />
      </label>
      <a className={done[r.key] ? "rp-done" : ""} href={readUrl(r.text)} target="_blank" rel="noopener noreferrer">{r.text}</a>
    </span>
  );

  return (
    <div className="rp">
      <style>{CSS}</style>

      <section className="rp-hero">
        <div className="brc-container rp-hero-grid">
          <div>
            <Eyebrow color="var(--gold-400)" withRule>{`${year} Reading Plans`}</Eyebrow>
            <h1>Read the Bible This Year</h1>
            <p>
              Choose the whole Bible, the Old Testament, or the New Testament. All three
              share one calendar, so someone reading a single Testament is in the same
              passage, on the same day, as someone reading the whole Bible.
            </p>
          </div>
          <div className="rp-today">
            <p className="rp-today-label">
              {today ? "Today" : "Starts"} · {WEEKDAYS[feature.weekday]}, {MONTHS[feature.month]} {feature.date}
            </p>
            {feature.readings.length > 0
              ? feature.readings.map(reading)
              : <p className="rp-rest">No new reading today. Use it to catch up.</p>}
            <p className="rp-today-plan">{active.name} plan</p>
          </div>
        </div>
      </section>

      <section className="rp-body">
        <div className="brc-container">
          <div className="rp-plans" role="group" aria-label="Choose a plan">
            {PLANS.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === plan} onClick={() => choose(p.id)}>
                <span className="rp-plan-name">{p.name}</span>
                <span className="rp-plan-pace">{p.pace}</span>
                <span className="rp-plan-detail">{p.detail}</span>
              </button>
            ))}
          </div>

          <div className="rp-bar">
            <div className="rp-progress">
              <p><strong>{readCount} of {all.length}</strong> readings done</p>
              <div className="rp-track"><div style={{ width: `${percent}%` }} /></div>
              <p className="rp-note">Tap a passage to read it. Checkmarks are saved on this device.</p>
            </div>
            <Button variant="secondary" onClick={() => window.print()}>Print this plan</Button>
          </div>

          <div className="rp-months" role="group" aria-label="Choose a month">
            {MONTHS.map((m, i) => (
              <button key={m} type="button" aria-pressed={i === month} aria-label={m} onClick={() => setMonth(i)}>{m.slice(0, 3)}</button>
            ))}
          </div>

          <h2 className="rp-print-title">{active.name} Reading Plan {year}</h2>
          <div className="rp-calendar">
            {MONTHS.map((m, i) => (
              <div key={m} className={`rp-month${i === month ? " rp-month--on" : ""}`}>
                <h2>{m}</h2>
                <ul>
                  {days.filter((d) => d.month === i && (plan !== "new-testament" || d.readings.length > 0)).map((d) => (
                    <li key={d.date} className={today && today.month === i && today.date === d.date ? "rp-is-today" : ""}>
                      <span className="rp-date"><b>{d.date}</b> {WEEKDAYS[d.weekday].slice(0, 3)}</span>
                      <span className="rp-readings">
                        {d.readings.length ? d.readings.map(reading) : <span className="rp-rest">Catch-up day</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.rp-hero { background: var(--ink-900); padding: 64px 0 56px; }
.rp-hero-grid { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(0,1fr); gap: clamp(2rem,5vw,5rem); align-items: center; }
.rp-hero h1 { color: var(--white); font-size: clamp(2.6rem,1.6rem + 4vw,4.5rem); margin: 16px 0 18px; line-height: .98; }
.rp-hero-grid > div:first-child > p { color: rgba(255,255,255,.72); font-size: 18px; line-height: 1.65; max-width: 52ch; margin: 0; }
.rp-today { background: var(--gold-400); border-radius: var(--radius-md); padding: 28px; color: var(--ink-900); }
.rp-today-label { font-weight: 600; margin: 0 0 10px; }
.rp-today-plan { margin: 12px 0 0; font-size: 15px; }
.rp-today .rp-reading { display: flex; }
.rp-today .rp-reading a { color: var(--ink-900); font-family: var(--font-display); font-weight: 800; font-size: clamp(1.7rem,1.3rem + 1.4vw,2.4rem); line-height: 1.1; text-transform: uppercase; }
.rp-today input { accent-color: var(--ink-900); }

.rp-body { padding: clamp(2.5rem,1.5rem + 4vw,5rem) 0 var(--section-y); }
.rp-plans { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; }
.rp-plans button { font: inherit; color: var(--text-body); text-align: left; cursor: pointer; background: var(--white); border: 2px solid var(--border-default); border-radius: var(--radius-md); padding: 20px 22px; display: flex; flex-direction: column; gap: 4px; }
.rp-plans button:hover { border-color: var(--gold-600); }
.rp-plans button[aria-pressed=true] { background: var(--ink-900); border-color: var(--ink-900); color: rgba(255,255,255,.75); }
.rp-plan-name { font-family: var(--font-display); font-weight: 800; font-size: 1.75rem; line-height: 1.1; text-transform: uppercase; color: var(--text-strong); }
.rp-plan-pace { font-weight: 600; color: var(--gold-800); }
.rp-plan-detail { font-size: 15px; }
.rp-plans [aria-pressed=true] .rp-plan-name { color: var(--white); }
.rp-plans [aria-pressed=true] .rp-plan-pace { color: var(--gold-400); }

.rp-bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin: 32px 0; }
.rp-progress { flex: 1 1 280px; max-width: 560px; }
.rp-progress p { margin: 0; }
.rp-track { height: 8px; border-radius: 99px; background: var(--ink-150); overflow: hidden; margin: 8px 0; }
.rp-track div { height: 100%; background: var(--gold-500); }
.rp-note { font-size: 14px; color: var(--text-muted); }

.rp-months { display: grid; grid-template-columns: repeat(12,minmax(0,1fr)); gap: 6px; margin-bottom: 32px; }
.rp-months button { min-height: 44px; font-family: var(--font-semicond); font-weight: 700; font-size: 15px; background: transparent; color: var(--text-strong); border: 1px solid var(--border-default); border-radius: var(--radius-sm); cursor: pointer; padding: 0; }
.rp-months button:hover { background: var(--gold-100); }
.rp-months button[aria-pressed=true] { background: var(--gold-400); border-color: var(--gold-400); color: var(--ink-900); }

.rp-print-title, .rp-month { display: none; }
.rp-month--on { display: block; }
.rp-month ul { list-style: none; margin: 0; padding: 0; columns: 2; column-gap: 48px; }
.rp-month li { display: flex; align-items: flex-start; gap: 12px; padding: 4px 8px; border-bottom: 1px solid var(--border-subtle); break-inside: avoid; }
.rp-is-today { background: var(--gold-100); }
.rp-date { flex: 0 0 66px; line-height: 44px; color: var(--text-muted); font-size: 15px; }
.rp-date b { display: inline-block; min-width: 22px; font-size: 17px; }
.rp-readings { flex: 1; min-width: 0; display: flex; flex-wrap: wrap; column-gap: 20px; }
.rp-reading { display: inline-flex; align-items: center; min-height: 44px; }
.rp-check { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 44px; margin-left: -9px; cursor: pointer; flex: none; }
.rp-check input { width: 20px; height: 20px; margin: 0; accent-color: var(--gold-700); cursor: pointer; }
.rp-reading a { color: var(--text-strong); font-weight: 500; }
.rp-reading a:hover { text-decoration: underline; text-underline-offset: 3px; }
.rp-readings .rp-done { color: var(--text-muted); text-decoration: line-through; }
.rp-readings .rp-rest { line-height: 44px; color: var(--text-muted); }

@media (max-width: 860px) {
  .rp-hero-grid, .rp-plans { grid-template-columns: minmax(0,1fr); }
  .rp-hero { padding: 48px 0 40px; }
  .rp-plans { gap: 10px; }
  .rp-plans button { padding: 14px 18px; }
  .rp-months { grid-template-columns: repeat(6,minmax(0,1fr)); }
  .rp-month ul { columns: 1; }
}

@media print {
  @page { margin: 1.1cm; }
  header, footer, body > div, .rp-hero, .rp-plans, .rp-bar, .rp-months { display: none !important; }
  body { background: #fff; }
  .rp-body { padding: 0; }
  .rp .brc-container { max-width: none; padding: 0; }
  .rp-print-title { display: block; font-size: 18pt; margin: 0 0 8pt; }
  .rp-calendar { columns: 3; column-gap: 16pt; }
  .rp-month { display: block; margin-bottom: 9pt; }
  .rp-month h2 { font-size: 12pt; margin: 0 0 2pt; break-after: avoid; }
  .rp-month ul { columns: 1; }
  .rp-month li { padding: 1pt 0; gap: 4pt; border: 0; background: none; }
  .rp-date { flex-basis: 34pt; line-height: 1.3; font-size: 7.5pt; color: #333; }
  .rp-date b { font-size: 8pt; min-width: 11pt; }
  .rp-readings { column-gap: 6pt; }
  .rp-reading { min-height: 0; font-size: 8pt; line-height: 1.3; }
  .rp-reading a { color: #000 !important; text-decoration: none !important; }
  .rp-check { width: 11pt; height: auto; margin: 0; justify-content: flex-start; }
  .rp-check input { width: 7pt; height: 7pt; }
  .rp-readings .rp-rest { font-size: 8pt; line-height: 1.3; }
}
`;
