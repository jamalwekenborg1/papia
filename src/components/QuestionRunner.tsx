import { useState } from 'react';
import type { Question } from '../lib/questions';
import { playCorrect, playWrong } from '../lib/sound';
import { XP } from '../state/progress';
import { useFullscreen } from '../lib/fullscreen';
import { useProgress } from '../state/ProgressContext';
import Icon from './Icon';
import ProgressBar from './ProgressBar';
import MatchPairs from './exercises/MatchPairs';
import MultipleChoice from './exercises/MultipleChoice';
import SentenceBuilder from './exercises/SentenceBuilder';
import Translate from './exercises/Translate';
import OrderLines from './exercises/OrderLines';
import JudgeSentence from './exercises/JudgeSentence';
import type { ExerciseResult } from './exercises/types';

export interface RunSummary {
  correct: number;
  total: number;
  xp: number;
}

interface Props {
  questions: Question[];
  onExit: () => void;
  onFinish?: (s: RunSummary) => void;
  /** Rendered op het eindscherm. */
  finishExtra?: (s: RunSummary) => React.ReactNode;
  onRestart?: () => void;
  title?: string;
}

/**
 * Speelt een reeks vragen af. Fout beantwoorde vragen worden achteraan de
 * reeks opnieuw aangeboden (één keer), en het herhalingssysteem onthoudt ze.
 */
export default function QuestionRunner({ questions, onExit, onFinish, finishExtra, onRestart, title }: Props) {
  useFullscreen();
  const { answer, progress } = useProgress();
  const [queue, setQueue] = useState<Question[]>(questions);
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<ExerciseResult | null>(null);
  const [retried] = useState(() => new Set<string>());
  const [stats, setStats] = useState({ correct: 0, total: 0, xp: 0 });
  const [summary, setSummary] = useState<RunSummary | null>(null);

  const q = queue[idx];
  const sound = progress.settings.feedbackSound;

  const handleResult = (r: ExerciseResult) => {
    setResult(r);
    if (sound) (r.correct ? playCorrect : playWrong)();
  };

  const next = (override = false) => {
    if (!result || !q) return;
    const correct = override || result.correct;
    const xp = correct ? (result.partial && !override ? XP.typo : XP.correct) : 0;
    if (result.itemResults && !override) {
      // Woorden verbinden: per woord vastleggen.
      const good = Object.entries(result.itemResults).filter(([, ok]) => ok).map(([id]) => id);
      const bad = Object.entries(result.itemResults).filter(([, ok]) => !ok).map(([id]) => id);
      if (good.length) answer(good, true, xp);
      if (bad.length) answer(bad, false);
    } else {
      answer(q.itemIds, correct, xp);
    }
    let newQueue = queue;
    if (!correct && !retried.has(q.id)) {
      retried.add(q.id);
      newQueue = [...queue, q];
      setQueue(newQueue);
    }
    const isRetry = idx >= questions.length;
    const newStats = {
      correct: stats.correct + (correct && !isRetry ? 1 : 0),
      total: stats.total + (isRetry ? 0 : 1),
      xp: stats.xp + xp
    };
    setStats(newStats);
    setResult(null);
    if (idx + 1 >= newQueue.length) {
      setSummary(newStats);
      onFinish?.(newStats);
    } else setIdx(idx + 1);
  };

  if (!questions.length) {
    return (
      <div className="card mt-10 text-center">
        <p className="text-lg font-semibold">Er zijn (nog) geen vragen voor deze selectie.</p>
        <p className="mt-2 text-slate-500">Maak eerst een les af of kies een andere categorie.</p>
        <button className="btn-primary mt-6" onClick={onExit}>
          Terug
        </button>
      </div>
    );
  }

  if (summary) {
    const pct = summary.total ? Math.round((summary.correct / summary.total) * 100) : 0;
    return (
      <div className="animate-pop pt-10 text-center" data-testid="finish">
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-lagoon-400 to-sea-500 text-5xl shadow-lg">
          {pct >= 80 ? '🌴' : pct >= 50 ? '🐠' : '🌊'}
        </div>
        <h2 className="mt-6 text-3xl font-bold">{pct >= 80 ? 'Masha bon!' : pct >= 50 ? 'Bon trabou!' : 'Sigui purba!'}</h2>
        <p className="mt-1 text-slate-500">{pct >= 80 ? 'Heel goed!' : pct >= 50 ? 'Goed gedaan!' : 'Blijf oefenen!'}</p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="card">
            <p className="text-3xl font-bold text-lagoon-600">{pct}%</p>
            <p className="text-sm text-slate-500">
              {summary.correct} van {summary.total} goed
            </p>
          </div>
          <div className="card">
            <p className="text-3xl font-bold text-sea-600">+{summary.xp}</p>
            <p className="text-sm text-slate-500">XP verdiend</p>
          </div>
        </div>
        {finishExtra?.(summary)}
        <div className="mt-8 grid gap-3">
          {onRestart && (
            <button className="btn-ghost" onClick={onRestart} data-testid="restart">
              Nog een keer
            </button>
          )}
          <button className="btn-primary" onClick={onExit} data-testid="done">
            Klaar
          </button>
        </div>
      </div>
    );
  }

  const done = !!result;
  const key = `${q.id}-${idx}`;
  return (
    <div className="flex min-h-[calc(100dvh-2rem)] flex-col">
      <div className="flex items-center gap-3 pb-2 pt-4">
        <button onClick={onExit} className="rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Stoppen">
          <Icon name="close" />
        </button>
        <ProgressBar value={idx} max={queue.length} />
        <span className="text-xs font-semibold tabular-nums text-slate-500">
          {Math.min(idx + 1, queue.length)}/{queue.length}
        </span>
      </div>
      {title && <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>}
      {idx >= questions.length && <p className="mt-2 text-center text-xs font-semibold text-amber-700">🔁 Herkansing</p>}
      <div className="flex-1 pb-48 pt-4">
        {q.kind === 'mc' && <MultipleChoice key={key} question={q} onResult={handleResult} done={done} />}
        {q.kind === 'match' && <MatchPairs key={key} question={q} onResult={handleResult} done={done} />}
        {q.kind === 'build' && <SentenceBuilder key={key} question={q} onResult={handleResult} done={done} />}
        {q.kind === 'translate' && <Translate key={key} question={q} onResult={handleResult} done={done} />}
        {q.kind === 'order' && <OrderLines key={key} question={q} onResult={handleResult} done={done} />}
        {q.kind === 'judge' && <JudgeSentence key={key} question={q} onResult={handleResult} done={done} />}
      </div>

      {result && (
        <div
          className={`fixed inset-x-0 bottom-0 z-40 animate-pop border-t-2 safe-bottom ${
            result.correct ? 'border-lagoon-300 bg-lagoon-50' : 'border-rose-300 bg-rose-50'
          }`}
          data-testid="feedback"
        >
          <div className="mx-auto max-w-xl px-5 pb-5 pt-4">
            <p className={`text-lg font-bold ${result.correct ? 'text-lagoon-800' : 'text-rose-700'}`}>
              {result.correct ? (result.partial ? 'Bijna goed!' : 'Bon! Goed zo 🎉') : 'Niet helemaal'}
            </p>
            {result.correctAnswer && (
              <p className="mt-1 text-slate-800">
                Juiste antwoord: <strong>{result.correctAnswer}</strong>
              </p>
            )}
            {result.message && <p className="mt-1 text-sm text-slate-600">{result.message}</p>}
            <div className="mt-4 flex gap-3">
              {result.allowOverride && (
                <button className="btn-ghost flex-1 text-sm" onClick={() => next(true)} data-testid="override">
                  Mijn antwoord klopt ook
                </button>
              )}
              <button
                className={`btn flex-[2] text-white ${result.correct ? 'bg-lagoon-600' : 'bg-rose-500'}`}
                onClick={() => next(false)}
                data-testid="next"
                autoFocus
              >
                Verder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
