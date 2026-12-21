import { useEffect, useRef, useState } from 'react';
import { checkAnswer } from '../../lib/answer';
import type { TranslateQuestion } from '../../lib/questions';
import { AudioButton } from '../AudioPlayer';
import ReviewFlag from '../ReviewFlag';
import type { ExerciseProps } from './types';

/** Zelfstandig vertalen met vrije invoer. */
export default function Translate({ question: q, onResult, done }: ExerciseProps<TranslateQuestion>) {
  const [value, setValue] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);

  const check = () => {
    if (!value.trim()) return;
    const { result, best } = checkAnswer(value, q.answers);
    const extra = q.explanation ? ` ${q.explanation}` : '';
    if (result === 'exact')
      onResult({
        correct: true,
        message: (q.answers.length > 1 ? `Ook goed: ${q.answers.filter((a) => a !== best).join(' · ')}.` : '') + extra || undefined
      });
    else if (result === 'accents') onResult({ correct: true, partial: true, message: `Let op de accenten: ${best}.${extra}` });
    else if (result === 'typo') onResult({ correct: true, partial: true, message: `Bijna! Kleine typfout. Juist: ${best}.${extra}` });
    else onResult({ correct: false, correctAnswer: q.answers[0], allowOverride: true, message: q.explanation });
  };

  const toPap = q.direction === 'nl-pap';
  return (
    <div className="animate-pop">
      <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700">
        {q.label ?? (q.context ? 'Antwoord in het Papiamentu' : `Vertaal naar het ${toPap ? 'Papiamentu' : 'Nederlands'}`)}
      </p>
      {q.label && q.context && (
        <p className="mt-3 rounded-2xl bg-white p-4 text-2xl font-bold text-slate-900 shadow-sm ring-1 ring-slate-900/5" data-testid="transform-from">
          {q.context}
        </p>
      )}
      {!q.label && q.context && (
        <p className="mt-3 inline-block rounded-2xl rounded-bl-md bg-white px-4 py-2.5 font-semibold text-slate-800 shadow-sm ring-1 ring-slate-900/5">
          💬 {q.context}
        </p>
      )}
      {!q.label && q.context && <p className="mt-3 text-sm text-slate-500">Jij wilt zeggen:</p>}
      <div className="mt-2 flex items-start gap-2">
        <h2 className={`flex-1 font-bold leading-snug ${q.label ? 'text-lg text-sea-700' : 'text-2xl text-slate-900'}`} data-testid="prompt">
          {q.label && '✏️ '}
          {q.prompt}
        </h2>
        <AudioButton src={q.audio} />
      </div>
      <ReviewFlag show={q.review} />
      <textarea
        ref={input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!done) check();
          }
        }}
        readOnly={done}
        rows={3}
        autoCapitalize="sentences"
        autoCorrect="off"
        spellCheck={false}
        placeholder={toPap ? 'Typ in het Papiamentu…' : 'Typ in het Nederlands…'}
        className="mt-6 w-full resize-none rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg outline-none focus:border-lagoon-400"
        data-testid="translate-input"
      />
      {toPap && !done && (
        <div className="mt-2 flex flex-wrap gap-2">
          {['à', 'è', 'ò', 'ù', 'é', 'ñ', 'ü'].map((ch) => (
            <button
              key={ch}
              className="h-9 w-9 rounded-lg bg-white font-semibold ring-1 ring-slate-200"
              onClick={() => {
                setValue((v) => v + ch);
                input.current?.focus();
              }}
            >
              {ch}
            </button>
          ))}
        </div>
      )}
      {!done && (
        <button className="btn-primary mt-6 w-full" onClick={check} disabled={!value.trim()} data-testid="check">
          Controleer
        </button>
      )}
    </div>
  );
}
