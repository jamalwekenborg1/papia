import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { categoryById, grammarById, sentences, words, type CategoryId, type GrammarId } from '../data';
import QuestionRunner from '../components/QuestionRunner';
import { lessonItemIds, mnemonicQuiz, practiceSession, questionForItem, type PracticeOptions, type Question } from '../lib/questions';
import { pickByPriority } from '../lib/srs';
import { useProgress } from '../state/ProgressContext';

const titles: Record<string, string> = {
  herhaling: 'Herhalingsmodus',
  mix: 'Mix',
  reply: 'Wat antwoord je?',
  grammar: 'Grammatica-training',
  blocks: 'Bouwen met blokken',
  judge: 'Goed of fout?',
  ezelsbrug: 'Ezelsbruggetjes-quiz',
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
  const g = params.get('g') as GrammarId | null;
  const topic = g ? grammarById[g] : undefined;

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
    if (mode === 'ezelsbrug') return mnemonicQuiz(known ? learnedGrammar : undefined, 10);
    const kind = (titles[mode] ? mode : 'mix') as PracticeOptions['kind'];
    return practiceSession({
      kind,
      category: cat,
      grammar: topic?.id,
      learned: known ? learnedGrammar : undefined,
      stats: progress.items,
      count: mode === 'grammar' || mode === 'judge' ? 12 : 10
    });
  }, [mode, cat, known, g, run]); // eslint-disable-line react-hooks/exhaustive-deps

  const sub = topic ? ` · ${topic.title}` : mode !== 'herhaling' && cat !== 'alle' ? ` · ${categoryById[cat]?.title ?? ''}` : '';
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
