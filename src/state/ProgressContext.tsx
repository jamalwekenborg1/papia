import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { lessons, type GrammarId } from '../data';
import {
  addXp,
  completeLesson as completeLessonFn,
  defaultProgress,
  loadProgress,
  logActivity,
  recordAnswer,
  sanitize,
  saveProgress,
  STORAGE_KEY,
  XP,
  type Progress
} from './progress';

interface Ctx {
  progress: Progress;
  learnedGrammar: Set<GrammarId>;
  answer: (itemIds: string[], correct: boolean, xp?: number) => void;
  gainXp: (amount: number) => void;
  log: (kind: 'reviews' | 'cards') => void;
  completeLesson: (lessonId: string, score: number) => void;
  markGrammar: (id: GrammarId, studied: boolean) => void;
  flashcard: (wordId: string, known: boolean) => void;
  finishConversation: (id: string) => void;
  update: (fn: (p: Progress) => Progress) => void;
  reset: () => void;
  importData: (json: string) => boolean;
}

const ProgressCtx = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Synchroniseer tussen tabbladen.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setProgress(loadProgress());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => setProgress((p) => fn(p)), []);

  const learnedGrammar = useMemo(() => {
    const set = new Set<GrammarId>(progress.studiedGrammar);
    for (const l of lessons) if (progress.completedLessons[l.id]) l.grammar.forEach((g) => set.add(g));
    return set;
  }, [progress.studiedGrammar, progress.completedLessons]);

  const value: Ctx = useMemo(
    () => ({
      progress,
      learnedGrammar,
      update,
      answer: (itemIds, correct, xp) =>
        update((p) => addXp(recordAnswer(p, itemIds, correct), correct ? xp ?? XP.correct : 0)),
      gainXp: (amount) => update((p) => addXp(p, amount)),
      log: (kind) => update((p) => logActivity(p, kind)),
      completeLesson: (lessonId, score) =>
        update((p) => addXp(logActivity(completeLessonFn(p, lessonId, score), 'lessons'), XP.lessonBonus)),
      markGrammar: (id, studied) =>
        update((p) => ({
          ...p,
          studiedGrammar: studied
            ? Array.from(new Set([...p.studiedGrammar, id]))
            : p.studiedGrammar.filter((g) => g !== id)
        })),
      flashcard: (wordId, known) =>
        update((p) => {
          const withAnswer = recordAnswer(p, [wordId], known);
          return addXp(
            logActivity({ ...withAnswer, flashcardsSeen: { ...p.flashcardsSeen, [wordId]: (p.flashcardsSeen[wordId] ?? 0) + 1 } }, 'cards'),
            XP.flashcard
          );
        }),
      finishConversation: (id) =>
        update((p) =>
          p.conversationsDone.includes(id)
            ? addXp(logActivity(p, 'conversations'), 5)
            : addXp(logActivity({ ...p, conversationsDone: [...p.conversationsDone, id] }, 'conversations'), XP.conversation)
        ),
      reset: () => setProgress(defaultProgress()),
      importData: (json) => {
        try {
          const parsed = JSON.parse(json);
          if (!parsed || typeof parsed !== 'object' || !('xp' in parsed)) return false;
          setProgress(sanitize(parsed));
          return true;
        } catch {
          return false;
        }
      }
    }),
    [progress, learnedGrammar, update]
  );

  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): Ctx {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error('useProgress buiten ProgressProvider');
  return ctx;
}
