"use client";
import { useLayoutEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { LINKS } from "./socialLinks";
import { contribStats, dayLabel, monthOf, type ContribDay } from "./contributions";
import { useContributions } from "./useContributions";

/** GitHub's contribution graph, drawn like github.com: weeks as columns, Sunday on top. */

const CELL = 10;
const STEP = 13; // cell + gap
const LEFT = 30; // room for Mon / Wed / Fri
const TOP = 16; // room for month names
const WEEKS = 53;

const dow = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** A blank year for the loading state. */
function emptyWeeks(): ContribDay[][] {
  const today = new Date();
  const end = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const start = end - (WEEKS - 1) * 7 * 864e5 - new Date(end).getUTCDay() * 864e5;
  const weeks: ContribDay[][] = [];
  for (let t = start; t <= end; t += 864e5) {
    const date = new Date(t).toISOString().slice(0, 10);
    if (!weeks.length || dow(date) === 0) weeks.push([]);
    weeks[weeks.length - 1].push({ date, count: 0, level: 0 });
  }
  return weeks;
}

function monthLabels(weeks: ContribDay[][]) {
  const labels: { x: number; text: string }[] = [];
  let prev = "";
  weeks.forEach((week, i) => {
    const first = week.find((d) => d.date.slice(8, 10) <= "07") ?? week[0];
    const m = monthOf(first.date);
    if (m !== prev) {
      // Like GitHub: skip a label that would crowd the next one.
      if (labels.length && i - (labels[labels.length - 1].x - LEFT) / STEP < 3) labels.pop();
      labels.push({ x: LEFT + i * STEP, text: m });
      prev = m;
    }
  });
  return labels;
}

export function ContribGrid({
  weeks,
  label,
  mini = false,
}: {
  weeks: ContribDay[][];
  label: string;
  /** Widget size: no labels. */
  mini?: boolean;
}) {
  const left = mini ? 0 : LEFT;
  const top = mini ? 0 : TOP;
  const w = left + weeks.length * STEP - (STEP - CELL);
  const h = top + 7 * STEP - (STEP - CELL);
  return (
    <svg
      className={`os-contrib-grid${mini ? " is-mini" : ""}`}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label={label}
    >
      {!mini &&
        monthLabels(weeks).map((m) => (
          <text key={m.x} x={m.x} y={10} className="os-contrib-text">
            {m.text}
          </text>
        ))}
      {!mini &&
        ([1, 3, 5] as const).map((r) => (
          <text key={r} x={0} y={top + r * STEP + 9} className="os-contrib-text">
            {["", "Mon", "", "Wed", "", "Fri"][r]}
          </text>
        ))}
      {weeks.map((week, i) =>
        week.map((d) => (
          <rect
            key={d.date}
            x={left + i * STEP}
            y={top + dow(d.date) * STEP}
            width={CELL}
            height={CELL}
            rx={2}
            className={`os-contrib-cell is-l${d.level}`}
          >
            <title>{dayLabel(d)}</title>
          </rect>
        )),
      )}
    </svg>
  );
}

function Legend() {
  return (
    <span className="os-contrib-legend" aria-hidden>
      Less
      {[0, 1, 2, 3, 4].map((l) => (
        <svg key={l} width={CELL} height={CELL} viewBox={`0 0 ${CELL} ${CELL}`}>
          <rect width={CELL} height={CELL} rx={2} className={`os-contrib-cell is-l${l}`} />
        </svg>
      ))}
      More
    </span>
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function ContributionsApp() {
  const state = useContributions();
  const scroller = useRef<HTMLDivElement>(null);
  const data = state.status === "ready" ? state.data : null;
  const weeks = data?.weeks ?? emptyWeeks();
  const stats = data ? contribStats(data.weeks) : null;

  // Narrow windows: start at the latest weeks, like GitHub on a phone.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [data]);

  const heading = data
    ? `${data.total.toLocaleString()} contribution${data.total === 1 ? "" : "s"} in the last year`
    : state.status === "error"
      ? "Couldn't reach GitHub right now"
      : "Counting contributions…";

  return (
    <div className="os-contrib">
      <div className="os-contrib-head">
        <h2>{heading}</h2>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="aqua-btn">
          <FaGithub aria-hidden /> View on GitHub
        </a>
      </div>
      <div className={`os-contrib-box${data ? "" : " is-loading"}`}>
        <div className="os-contrib-scroll" ref={scroller}>
          <ContribGrid weeks={weeks} label={data ? `${heading}. Darker squares are busier days.` : heading} />
        </div>
        <div className="os-contrib-foot">
          <span>Public contributions on github.com/{data?.user ?? "…"}</span>
          <Legend />
        </div>
      </div>
      {stats && (
        <dl className="os-contrib-stats">
          <div>
            <dt>Longest streak</dt>
            <dd>{plural(stats.longest, "day")}</dd>
          </div>
          <div>
            <dt>Current streak</dt>
            <dd>{plural(stats.current, "day")}</dd>
          </div>
          <div>
            <dt>Busiest day</dt>
            <dd>{stats.busiest ? dayLabel(stats.busiest) : "—"}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}
