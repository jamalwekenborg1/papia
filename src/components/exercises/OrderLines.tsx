import { useMemo, useState } from 'react';
import type { OrderQuestion } from '../../lib/questions';
import { shuffle } from '../../lib/random';
import ReviewFlag from '../ReviewFlag';
import type { ExerciseProps } from './types';

/** Zet de regels van een gesprek in de goede volgorde. */
export default function OrderLines({ question: q, onResult, done }: ExerciseProps<OrderQuestion>) {
  const pool = useMemo(() => {
    let s = shuffle(q.lines.map((_, i) => i));
    // Nooit al in de goede volgorde beginnen.
    if (s.every((v, i) => v === i) && s.length > 1) s = [...s.slice(1), s[0]];
    return s;
  }, [q]);
  const [chosen, setChosen] = useState<number[]>([]);

  const check = () => {
    const correct = chosen.every((v, i) => q.lines[v].pap === q.lines[i].pap);
    onResult({
      correct,
      correctAnswer: correct ? undefined : q.lines.map((l, i) => `${i + 1}. ${l.pap}`).join('  '),
      message: correct ? 'Het gesprek klopt!' : undefined
    });
  };

  const bubble = (i: number, pos?: number) => {
    const l = q.lines[i];
    const me = l.speaker === 'Jij';
    return (
      <div className={`rounded-2xl px-3 py-2 text-left ${me ? 'bg-lagoon-600 text-white' : 'bg-white ring-1 ring-slate-200'}`}>
        <p className={`text-xs font-semibold ${me ? 'text-lagoon-100' : 'text-sea-600'}`}>
          {pos !== undefined && <span className="mr-1">{pos + 1}.</span>}
          {l.speaker}
        </p>
        <p className="font-semibold">{l.pap}</p>
        <p className={`text-xs ${me ? 'text-lagoon-50/90' : 'text-slate-500'}`}>{l.nl}</p>
      </div>
    );
  };

  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">Zet het gesprek op volgorde</p>
      <h2 className="mt-2 text-xl font-bold text-slate-900">{q.title}</h2>
      {q.situation && <p className="text-sm text-slate-500">{q.situation}</p>}
      <ReviewFlag show={q.review} />

      <div className="mt-4 grid min-h-[6rem] gap-2 rounded-2xl border-2 border-dashed border-lagoon-200 bg-white/60 p-2" data-testid="order-answer">
        {chosen.length === 0 && <span className="m-auto text-sm text-slate-400">Tik de zinnen in de juiste volgorde</span>}
        {chosen.map((i, pos) => (
          <button key={i} onClick={() => !done && setChosen((c) => c.filter((x) => x !== i))} disabled={done} className={pos % 2 ? 'justify-self-end' : 'justify-self-start'}>
            {bubble(i, pos)}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-2">
        {pool
          .filter((i) => !chosen.includes(i))
          .map((i) => (
            <button key={i} onClick={() => !done && setChosen((c) => [...c, i])} disabled={done} data-testid="order-line" data-index={i} className="transition active:scale-[0.99]">
              {bubble(i)}
            </button>
          ))}
      </div>

      {!done && (
        <div className="mt-5 flex gap-3">
          <button className="btn-ghost flex-1" onClick={() => setChosen([])} disabled={!chosen.length}>
            Wissen
          </button>
          <button className="btn-primary flex-[2]" onClick={check} disabled={chosen.length !== q.lines.length} data-testid="check">
            Controleer
          </button>
        </div>
      )}
    </div>
  );
}
