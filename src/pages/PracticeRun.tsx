import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { categoryById, sentences, words, type CategoryId } from '../data';
import QuestionRunner from '../components/QuestionRunner';
import { lessonItemIds, practiceSession, questionForItem, type Question, type QuestionKind } from '../lib/questions';
import { pickByPriority } from '../lib/srs';
import { useProgress } from '../state/ProgressContext';

const titles: Record<string, string> = {
  herhaling: 'Herhalingsmodus',
  mix: 'Mix',
  reply: 'Wat antwoord je?',
  order: 'Gesprek op volgorde',
  mc: 'Meerkeuze',
  match: 'Woorden verbinden',
  build: 'Zinnen bouwen',
  translate: 'Vertalen'
};

export default function PracticeRun() {
  const { mode = 'mix' } = useParams();
  const [params] = useSearchParams();
  const nav = useNavigate();
  const { progress, learnedGrammar, log } = useProgress();
  const [run, setRun] = useState(0);
  const cat = (params.get('cat') ?? 'alle') as CategoryId | 'alle';
  const known = params.get('known') === '1';

  // Bevries stats/grammatica op het moment van starten, zodat de sessie niet verspringt.
  const questions = useMemo<Question[]>(() => {
    if (mode === 'herhaling') {
      const knownIds = lessonItemIds(Object.keys(progress.completedLessons));
      let qs = practiceSession({ kind: 'mix', learned: learnedGrammar, stats: progress.items, onlySeen: true, knownIds, count: 12 });
      if (qs.length < 4) {
        // Nog weinig geleerd: herhaal alleen woordenschat en zinnen zonder grammatica.
        const safe = [...words.map((w) => w.id), ...sentences.filter((s) => s.grammar.length === 0).map((s) => s.id)];
        qs = pickByPriority(safe, progress.items, 10)
          .map((id) => questionForItem(id, ['mc', 'build']))
          .filter((q): q is Question => !!q);
      }
      return qs;
    }
    const kind = (titles[mode] ? mode : 'mix') as QuestionKind | 'mix' | 'reply';
    return practiceSession({ kind, category: cat, learned: known ? learnedGrammar : undefined, stats: progress.items, count: 10 });
  }, [mode, cat, known, run]); // eslint-disable-line react-hooks/exhaustive-deps

  const sub = mode !== 'herhaling' && cat !== 'alle' ? ` · ${categoryById[cat]?.title ?? ''}` : '';
  return (
    <QuestionRunner
      key={`${mode}-${run}`}
      title={(titles[mode] ?? 'Oefenen') + sub}
      questions={questions}
      onExit={() => nav(mode === 'herhaling' ? '/' : '/oefenen')}
      onRestart={() => setRun((r) => r + 1)}
      onFinish={() => mode === 'herhaling' && log('reviews')}
    />
  );
}
