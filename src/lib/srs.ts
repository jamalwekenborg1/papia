/**
 * Slim herhalingssysteem (Leitner-variant).
 * - Goed: item gaat een "doos" omhoog en komt later terug.
 * - Fout: item gaat terug naar doos 0, is direct weer aan de beurt en
 *   krijgt extra gewicht zodat het vaker terugkomt.
 */
import { DAY_MS } from './date';

export interface ItemStat {
  box: number;
  due: number;
  correct: number;
  wrong: number;
  last: number;
  lastWrong?: number;
}

/** Interval per doos (in dagen). */
export const BOX_INTERVALS = [0, 1, 2, 4, 8, 16, 32];
export const MAX_BOX = BOX_INTERVALS.length - 1;

export function newStat(): ItemStat {
  return { box: 0, due: 0, correct: 0, wrong: 0, last: 0 };
}

export function applyAnswer(stat: ItemStat | undefined, correct: boolean, now = Date.now()): ItemStat {
  const s = { ...(stat ?? newStat()) };
  s.last = now;
  if (correct) {
    s.correct += 1;
    s.box = Math.min(MAX_BOX, s.box + 1);
    s.due = now + BOX_INTERVALS[s.box] * DAY_MS;
  } else {
    s.wrong += 1;
    s.lastWrong = now;
    s.box = 0;
    // Binnen 10 minuten opnieuw aan de beurt.
    s.due = now + 10 * 60 * 1000;
  }
  return s;
}

export function isDue(stat: ItemStat | undefined, now = Date.now()): boolean {
  return !!stat && stat.due <= now;
}

/**
 * Prioriteit voor herhaling: hoe hoger, hoe eerder het item terugkomt.
 * Items die vaak fout gingen en (over)tijd zijn, krijgen voorrang.
 */
export function priority(stat: ItemStat | undefined, now = Date.now()): number {
  if (!stat) return 1;
  const overdueDays = Math.max(0, (now - stat.due) / DAY_MS);
  const errorRate = stat.wrong / Math.max(1, stat.correct + stat.wrong);
  let p = 0;
  if (stat.due <= now) p += 50 + Math.min(30, overdueDays * 5);
  p += stat.wrong * 8 + errorRate * 40;
  p -= stat.box * 6;
  if (stat.lastWrong && now - stat.lastWrong < DAY_MS) p += 25;
  return p;
}

/** Kies n ids, gewogen naar prioriteit (met een beetje willekeur). */
export function pickByPriority(
  ids: string[],
  stats: Record<string, ItemStat>,
  n: number,
  now = Date.now(),
  rand: () => number = Math.random
): string[] {
  const scored = ids.map((id) => ({ id, score: priority(stats[id], now) + rand() * 15 }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, n).map((x) => x.id);
}

export function countDue(stats: Record<string, ItemStat>, now = Date.now()): number {
  return Object.values(stats).filter((s) => s.due <= now).length;
}
