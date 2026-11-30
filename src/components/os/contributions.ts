/**
 * GitHub contribution graph: types, the parser for GitHub's calendar HTML (used by
 * /api/github on the server) and helpers for drawing it. Plain module (no React) so the
 * route can import it; the client hook is in useContributions.ts.
 */

export interface ContribDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface Contributions {
  user: string;
  total: number;
  /** Sunday-first weeks, oldest first. The first and last week can be partial. */
  weeks: ContribDay[][];
}

/** Reads GitHub's contribution calendar fragment (github.com/users/<name>/contributions). */
export function parseContributions(html: string, user: string): Contributions {
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)/g)) {
    const n = /^(\d[\d,]*) contributions?/.exec(m[2].trim());
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }
  const days: ContribDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="([^"]+)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? 0);
    if (!date) continue;
    days.push({ date, count: (id && counts.get(id)) || 0, level: Math.min(4, Math.max(0, level)) as ContribDay["level"] });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const weeks: ContribDay[][] = [];
  for (const d of days) {
    const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
    if (!weeks.length || dow === 0) weeks.push([]);
    weeks[weeks.length - 1].push(d);
  }
  const total = days.reduce((sum, d) => sum + d.count, 0);
  return { user, total, weeks };
}

/* ---------- stats ---------- */

export interface ContribStats {
  longest: number;
  current: number;
  busiest: ContribDay | null;
}

export function contribStats(weeks: ContribDay[][]): ContribStats {
  const days = weeks.flat();
  let longest = 0;
  let run = 0;
  let busiest: ContribDay | null = null;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (d.count > 0 && (!busiest || d.count > busiest.count)) busiest = d;
  }
  // Current streak: today doesn't break it if nothing has been pushed yet.
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { longest, current, busiest };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function monthOf(date: string) {
  return MONTHS[Number(date.slice(5, 7)) - 1];
}

/** "3 contributions on Mar 4", like GitHub's tooltip. */
export function dayLabel(d: ContribDay) {
  const when = `${monthOf(d.date)} ${Number(d.date.slice(8, 10))}`;
  if (d.count === 0) return `No contributions on ${when}`;
  return `${d.count} contribution${d.count === 1 ? "" : "s"} on ${when}`;
}
