import { useMemo, useRef, useState } from 'react';
import type { MatchQuestion } from '../../lib/questions';
import { shuffle } from '../../lib/random';
import type { ExerciseProps } from './types';

/** Woorden verbinden: tik links een Papiamentu-woord en rechts de betekenis. */
export default function MatchPairs({ question: q, onResult, done }: ExerciseProps<MatchQuestion>) {
  const left = useMemo(() => shuffle(q.pairs), [q]);
  const right = useMemo(() => shuffle(q.pairs), [q]);
  const [selL, setSelL] = useState<string | null>(null);
  const [selR, setSelR] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const mistakes = useRef<Record<string, boolean>>({});

  const attempt = (l: string | null, r: string | null) => {
    if (!l || !r) return;
    if (l === r) {
      const next = new Set(matched).add(l);
      setMatched(next);
      setSelL(null);
      setSelR(null);
      if (next.size === q.pairs.length) {
        const itemResults = Object.fromEntries(q.pairs.map((p) => [p.itemId, !mistakes.current[p.itemId]]));
        const errors = Object.values(itemResults).filter((x) => !x).length;
        onResult({
          correct: errors === 0,
          itemResults,
          message: errors === 0 ? 'Alles in één keer goed verbonden!' : `Klaar! ${errors} paar${errors > 1 ? 'en' : ''} ging eerst fout – die komen vaker terug.`
        });
      }
    } else {
      mistakes.current[l] = true;
      mistakes.current[r] = true;
      setWrongFlash(`${l}|${r}`);
      setTimeout(() => {
        setWrongFlash(null);
        setSelL(null);
        setSelR(null);
      }, 450);
    }
  };

  const btn = (id: string, text: string, side: 'L' | 'R') => {
    const isMatched = matched.has(id);
    const sel = side === 'L' ? selL === id : selR === id;
    const flashing = wrongFlash && wrongFlash.split('|')[side === 'L' ? 0 : 1] === id;
    let cls = 'border-slate-200 bg-white';
    if (isMatched) cls = 'border-lagoon-200 bg-lagoon-50 text-lagoon-400';
    else if (flashing) cls = 'border-rose-400 bg-rose-50 animate-shake';
    else if (sel) cls = 'border-sea-500 bg-sea-50 text-sea-900';
    return (
      <button
        key={id}
        disabled={isMatched || done}
        data-testid={`match-${side}`}
        data-pair={id}
        onClick={() => {
          if (side === 'L') {
            setSelL(id);
            attempt(id, selR);
          } else {
            setSelR(id);
            attempt(selL, id);
          }
        }}
        className={`min-h-14 w-full rounded-2xl border-2 px-3 py-2 text-center text-[15px] font-semibold transition ${cls}`}
      >
        {text}
      </button>
    );
  };

  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">Woorden verbinden</p>
      <h2 className="mt-2 text-xl font-bold text-slate-900">Tik de paren die bij elkaar horen</h2>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="grid gap-3">{left.map((p) => btn(p.itemId, p.left, 'L'))}</div>
        <div className="grid gap-3">{right.map((p) => btn(p.itemId, p.right, 'R'))}</div>
      </div>
    </div>
  );
}
