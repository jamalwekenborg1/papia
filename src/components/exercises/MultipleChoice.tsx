import { useState } from 'react';
import type { MCQuestion } from '../../lib/questions';
import { AudioButton } from '../AudioPlayer';
import ReviewFlag from '../ReviewFlag';
import type { ExerciseProps } from './types';

export default function MultipleChoice({ question: q, onResult, done }: ExerciseProps<MCQuestion>) {
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (opt: string) => {
    if (done) return;
    setPicked(opt);
    const correct = opt === q.answer;
    onResult({
      correct,
      correctAnswer: correct ? undefined : q.answer,
      message: q.explanation
    });
  };

  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">{q.title}</p>
      <div className="mt-3 flex items-start gap-2">
        <h2 className="flex-1 text-2xl font-bold leading-snug text-slate-900" data-testid="prompt">
          {q.prompt}
        </h2>
        <AudioButton src={q.audio} />
      </div>
      {q.hint && <p className="mt-1 text-slate-500">“{q.hint}”</p>}
      <div className="mt-1">
        <ReviewFlag show={q.review} />
      </div>
      <div className="mt-6 grid gap-3">
        {q.options.map((opt, i) => {
          let cls = 'option hover:border-lagoon-300';
          if (done) {
            if (opt === q.answer) cls = 'option border-lagoon-500 bg-lagoon-50 text-lagoon-900';
            else if (opt === picked) cls = 'option border-rose-400 bg-rose-50 text-rose-800 animate-shake';
            else cls = 'option opacity-60';
          }
          return (
            <button key={opt} className={cls} onClick={() => choose(opt)} disabled={done} data-testid="mc-option">
              <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-500">
                {i + 1}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
