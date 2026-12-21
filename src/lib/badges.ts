import { conversations, grammarTopics, lessons, words } from '../data';
import type { Progress } from '../state/progress';

export interface Badge {
  id: string;
  emoji: string;
  title: string;
  description: string;
  unlocked: boolean;
  /** Voortgang richting de badge (0–1). */
  progress: number;
}

const ratio = (v: number, max: number) => Math.min(1, v / max);

export function computeBadges(p: Progress, learnedGrammar: number): Badge[] {
  const lessonsDone = Object.keys(p.completedLessons).length;
  const cards = Object.values(p.flashcardsSeen).reduce((a, b) => a + b, 0);
  const strongWords = words.filter((w) => (p.items[w.id]?.box ?? 0) >= 3).length;
  const convs = p.conversationsDone.length;
  const best = p.bestStreak;
  const list: Omit<Badge, 'unlocked'>[] = [
    { id: 'les1', emoji: '🌱', title: 'Bon biní!', description: 'Je eerste les afgerond', progress: ratio(lessonsDone, 1) },
    { id: 'les10', emoji: '📗', title: 'Op dreef', description: '10 lessen afgerond', progress: ratio(lessonsDone, 10) },
    { id: 'lesall', emoji: '🎓', title: 'Alle lessen', description: `Alle ${lessons.length} lessen afgerond`, progress: ratio(lessonsDone, lessons.length) },
    { id: 'streak3', emoji: '🔥', title: '3 dagen op rij', description: 'Streak van 3 dagen', progress: ratio(best, 3) },
    { id: 'streak7', emoji: '🌞', title: 'Een hele week', description: 'Streak van 7 dagen', progress: ratio(best, 7) },
    { id: 'streak30', emoji: '🏝️', title: 'Eilandbewoner', description: 'Streak van 30 dagen', progress: ratio(best, 30) },
    { id: 'xp100', emoji: '⭐', title: '100 XP', description: 'Verdien 100 XP', progress: ratio(p.xp, 100) },
    { id: 'xp1000', emoji: '🌟', title: '1000 XP', description: 'Verdien 1000 XP', progress: ratio(p.xp, 1000) },
    { id: 'conv5', emoji: '💬', title: 'Babbelaar', description: '5 gesprekken afgerond', progress: ratio(convs, 5) },
    { id: 'convall', emoji: '🗣️', title: 'Papiamentu-prater', description: `Alle ${conversations.length} gesprekken afgerond`, progress: ratio(convs, conversations.length) },
    { id: 'cards100', emoji: '🃏', title: 'Kaartenfan', description: '100 flitskaarten bekeken', progress: ratio(cards, 100) },
    { id: 'words50', emoji: '🧠', title: 'Woordenschat', description: '50 woorden goed onthouden', progress: ratio(strongWords, 50) },
    { id: 'grammar', emoji: '💡', title: 'Grammaticakenner', description: `Alle ${grammarTopics.length} grammatica-onderwerpen`, progress: ratio(learnedGrammar, grammarTopics.length) },
    { id: 'answers500', emoji: '🎯', title: 'Doorzetter', description: '500 vragen beantwoord', progress: ratio(p.totals.answered, 500) }
  ];
  return list.map((b) => ({ ...b, unlocked: b.progress >= 1 }));
}
