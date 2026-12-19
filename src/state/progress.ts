/**
 * Voortgang – alles wordt lokaal opgeslagen in localStorage.
 */
import type { GrammarId } from '../data';
import { addDays, dayKey } from '../lib/date';
import { applyAnswer, type ItemStat } from '../lib/srs';

export const STORAGE_KEY = 'papia-progress-v1';

export interface DayActivity {
  lessons: number;
  reviews: number;
  cards: number;
  conversations: number;
}

export interface Progress {
  version: 1;
  xp: number;
  streak: number;
  bestStreak: number;
  lastActiveDay: string | null;
  dailyGoal: number;
  xpByDay: Record<string, number>;
  completedLessons: Record<string, { completedAt: string; bestScore: number; times: number }>;
  /** Grammatica die expliciet als geleerd is gemarkeerd. */
  studiedGrammar: GrammarId[];
  items: Record<string, ItemStat>;
  flashcardsSeen: Record<string, number>;
  conversationsDone: string[];
  totals: { answered: number; correct: number };
  /** Activiteit per dag (voor het dagplan). */
  activity: Record<string, DayActivity>;
  settings: { showReviewFlags: boolean; feedbackSound: boolean };
}

export function defaultProgress(): Progress {
  return {
    version: 1,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastActiveDay: null,
    dailyGoal: 50,
    xpByDay: {},
    completedLessons: {},
    studiedGrammar: [],
    items: {},
    flashcardsSeen: {},
    conversationsDone: [],
    totals: { answered: 0, correct: 0 },
    activity: {},
    settings: { showReviewFlags: true, feedbackSound: true }
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return sanitize(JSON.parse(raw));
  } catch {
    return defaultProgress();
  }
}

export function sanitize(data: unknown): Progress {
  const d = defaultProgress();
  if (!data || typeof data !== 'object') return d;
  const p = data as Partial<Progress>;
  return {
    ...d,
    ...p,
    version: 1,
    xpByDay: { ...(p.xpByDay ?? {}) },
    completedLessons: { ...(p.completedLessons ?? {}) },
    studiedGrammar: Array.isArray(p.studiedGrammar) ? p.studiedGrammar : [],
    items: { ...(p.items ?? {}) },
    flashcardsSeen: { ...(p.flashcardsSeen ?? {}) },
    conversationsDone: Array.isArray(p.conversationsDone) ? p.conversationsDone : [],
    totals: { ...d.totals, ...(p.totals ?? {}) },
    activity: { ...(p.activity ?? {}) },
    settings: { ...d.settings, ...(p.settings ?? {}) }
  };
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* opslag vol of geblokkeerd */
  }
}

/** Streak zoals die nu getoond moet worden (0 als je een dag hebt gemist). */
export function currentStreak(p: Progress, today = dayKey()): number {
  if (!p.lastActiveDay) return 0;
  if (p.lastActiveDay === today || p.lastActiveDay === addDays(today, -1)) return p.streak;
  return 0;
}

/** Verwerk activiteit vandaag: XP toevoegen en streak bijwerken. */
export function addXp(p: Progress, amount: number, today = dayKey()): Progress {
  if (amount <= 0) return p;
  let streak = p.streak;
  if (p.lastActiveDay !== today) {
    streak = p.lastActiveDay === addDays(today, -1) ? p.streak + 1 : 1;
  }
  return {
    ...p,
    xp: p.xp + amount,
    streak,
    bestStreak: Math.max(p.bestStreak, streak),
    lastActiveDay: today,
    xpByDay: { ...p.xpByDay, [today]: (p.xpByDay[today] ?? 0) + amount }
  };
}

export const XP = { correct: 10, typo: 8, lessonBonus: 20, flashcard: 2, conversation: 15 };

export function recordAnswer(p: Progress, itemIds: string[], correct: boolean, now = Date.now()): Progress {
  const items = { ...p.items };
  for (const id of itemIds) items[id] = applyAnswer(items[id], correct, now);
  return {
    ...p,
    items,
    totals: { answered: p.totals.answered + 1, correct: p.totals.correct + (correct ? 1 : 0) }
  };
}

export function completeLesson(p: Progress, lessonId: string, score: number, today = dayKey()): Progress {
  const prev = p.completedLessons[lessonId];
  return {
    ...p,
    completedLessons: {
      ...p.completedLessons,
      [lessonId]: {
        completedAt: prev?.completedAt ?? today,
        bestScore: Math.max(prev?.bestScore ?? 0, score),
        times: (prev?.times ?? 0) + 1
      }
    }
  };
}

export function logActivity(p: Progress, kind: keyof DayActivity, today = dayKey()): Progress {
  const cur = p.activity[today] ?? { lessons: 0, reviews: 0, cards: 0, conversations: 0 };
  return { ...p, activity: { ...p.activity, [today]: { ...cur, [kind]: cur[kind] + 1 } } };
}

export function todayActivity(p: Progress, today = dayKey()): DayActivity {
  return p.activity[today] ?? { lessons: 0, reviews: 0, cards: 0, conversations: 0 };
}
