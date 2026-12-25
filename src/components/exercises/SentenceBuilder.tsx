import { useState } from 'react';
import { normalize } from '../../lib/answer';
import type { BuildQuestion } from '../../lib/questions';
import { slotInfo } from '../../data';
import ReviewFlag from '../ReviewFlag';
import type { ExerciseProps } from './types';

/** Zinnen bouwen door woorden aan te klikken. */
export default function SentenceBuilder({ question: q, onResult, done }: ExerciseProps<BuildQuestion>) {
  const [chosen, setChosen] = useState<number[]>([]);
  const add = (i: number) => !done && setChosen((c) => [...c, i]);
  const remove = (pos: number) => !done && setChosen((c) => c.filter((_, j) => j !== pos));
  const sentence = chosen.map((i) => q.tokens[i]).join(' ');

  const check = () => {
    const correct = normalize(sentence) === normalize(q.answer);
    onResult({ correct, correctAnswer: correct ? undefined : q.answer });
  };

  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">
        {q.blocks ? '🧱 Bouw de zin met blokken' : 'Bouw de zin in het Papiamentu'}
      </p>
      <h2 className="mt-2 text-2xl font-bold leading-snug text-slate-900" data-testid="prompt">
        {q.prompt}
      </h2>
      <ReviewFlag show={q.review} />
      <div
        className="mt-6 flex min-h-[7rem] flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed border-lagoon-200 bg-white p-3"
        data-testid="build-answer"
      >
        {chosen.length === 0 && <span className="m-auto text-sm text-slate-400">Tik op de woorden hieronder</span>}
        {chosen.map((i, pos) => (
          <button
            key={`${i}-${pos}`}
            onClick={() => remove(pos)}
            className="rounded-xl bg-lagoon-600 px-3 py-2 font-semibold text-white shadow-sm"
            disabled={done}
          >
            {q.tokens[i]}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {q.tokens.map((t, i) => {
          const used = chosen.includes(i);
          return (
            <button
              key={i}
              onClick={() => add(i)}
              disabled={used || done}
              data-testid="build-token"
              className={`rounded-xl border-2 px-3 py-2 font-semibold transition ${
                used ? 'border-slate-100 bg-slate-100 text-transparent' : 'border-slate-200 bg-white text-slate-800 hover:border-lagoon-300'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>
      {done && q.blocks && (
        <div className="mt-5 rounded-2xl bg-white p-3 ring-1 ring-slate-900/5" data-testid="block-roles">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Zo is de zin opgebouwd</p>
          <div className="flex flex-wrap gap-1.5">
            {q.blocks.map((b, i) => (
              <span key={i} className={`flex flex-col rounded-xl px-2.5 py-1 ring-1 ${slotInfo[b.role].color}`}>
                <span className="font-semibold">{b.text}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wide opacity-70">{slotInfo[b.role].label}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      {!done && (
        <div className="mt-6 flex gap-3">
          <button className="btn-ghost flex-1" onClick={() => setChosen([])} disabled={!chosen.length}>
            Wissen
          </button>
          <button className="btn-primary flex-[2]" onClick={check} disabled={!chosen.length} data-testid="check">
            Controleer
          </button>
        </div>
      )}
    </div>
  );
}
