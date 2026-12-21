import { useState } from 'react';
import type { JudgeQuestion } from '../../lib/questions';
import ReviewFlag from '../ReviewFlag';
import type { ExerciseProps } from './types';

/** "Goed of fout?" – klopt de grammatica van deze zin? */
export default function JudgeSentence({ question: q, onResult, done }: ExerciseProps<JudgeQuestion>) {
  const [picked, setPicked] = useState<boolean | null>(null);

  const choose = (saysCorrect: boolean) => {
    if (done) return;
    setPicked(saysCorrect);
    const correct = saysCorrect === q.correct;
    const verdict = q.correct ? 'De zin klopt.' : `De zin is fout. Goed is: ${q.fix}`;
    onResult({ correct, message: `${correct ? '' : verdict + ' '}${q.explanation}`.trim() });
  };

  const style = (value: boolean) => {
    if (!done) return value ? 'border-lagoon-200 bg-white hover:border-lagoon-400' : 'border-rose-200 bg-white hover:border-rose-300';
    if (value === q.correct) return 'border-lagoon-500 bg-lagoon-50 text-lagoon-900';
    if (value === picked) return 'border-rose-400 bg-rose-50 text-rose-800 animate-shake';
    return 'border-slate-200 bg-white opacity-50';
  };

  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">Klopt deze zin?</p>
      <p className="mt-3 text-slate-500">Bedoeld: “{q.nl}”</p>
      <h2 className="mt-2 rounded-2xl bg-white p-4 text-2xl font-bold leading-snug text-slate-900 shadow-sm ring-1 ring-slate-900/5" data-testid="prompt">
        {q.sentence}
      </h2>
      <ReviewFlag show={q.review} />
      {done && !q.correct && q.fix && (
        <p className="mt-3 rounded-xl bg-lagoon-50 px-4 py-2 font-semibold text-lagoon-900" data-testid="judge-fix">
          ✔ {q.fix}
        </p>
      )}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-5 text-lg font-bold transition ${style(true)}`}
          onClick={() => choose(true)}
          disabled={done}
          data-testid="judge-option"
          data-correct={q.correct ? 'true' : 'false'}
        >
          <span className="text-3xl">👍</span>Goed
        </button>
        <button
          className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-5 text-lg font-bold transition ${style(false)}`}
          onClick={() => choose(false)}
          disabled={done}
          data-testid="judge-option"
          data-correct={q.correct ? 'false' : 'true'}
        >
          <span className="text-3xl">👎</span>Fout
        </button>
      </div>
    </div>
  );
}
