import { useEffect, useMemo, useRef, useState } from 'react';
import type { Conversation } from '../data';
import { conversations, responses } from '../data';
import { tooSimilar } from '../lib/answer';
import { shuffle } from '../lib/random';
import { useFullscreen } from '../lib/fullscreen';
import { playCorrect, playWrong } from '../lib/sound';
import { useProgress } from '../state/ProgressContext';
import { AudioButton } from './AudioPlayer';
import Icon from './Icon';
import ReviewFlag from './ReviewFlag';

const ME = 'Jij';

interface Turn {
  index: number;
  options: string[];
}

/**
 * Speel een gesprek: de ander praat, en op jouw beurt kies je wat je
 * terugzegt. Een fout antwoord geeft een hint en je probeert opnieuw.
 */
export default function ChatPlay({ conversation: c, onExit, onDone }: { conversation: Conversation; onExit: () => void; onDone: (score: { correct: number; total: number }) => void }) {
  useFullscreen();
  const { progress, answer } = useProgress();
  const sound = progress.settings.feedbackSound;

  // Opties per beurt van "Jij": juiste zin + 2 afleiders.
  const turns = useMemo<Record<number, Turn>>(() => {
    const pool = [
      ...conversations.filter((x) => x.id !== c.id).flatMap((x) => x.lines.filter((l) => l.speaker === ME).map((l) => l.pap)),
      ...responses.map((r) => r.reply)
    ];
    const out: Record<number, Turn> = {};
    c.lines.forEach((l, i) => {
      if (l.speaker !== ME) return;
      const own = c.lines.filter((x, j) => j !== i && x.speaker === ME).map((x) => x.pap);
      const distract = Array.from(new Set([...shuffle(own).slice(0, 1), ...shuffle(pool)])).filter((x) => !tooSimilar(x, l.pap, 0.4));
      out[i] = { index: i, options: shuffle([l.pap, ...distract.slice(0, 2)]) };
    });
    return out;
  }, [c]);

  const [shown, setShown] = useState(0); // aantal zichtbare regels
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState<Set<number>>(new Set());
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  const myTurns = Object.keys(turns).length;
  const next = c.lines[shown];
  const waitingForMe = !!next && next.speaker === ME;

  // De ander praat automatisch, met een kleine pauze.
  useEffect(() => {
    if (finished) return;
    if (shown >= c.lines.length) {
      setFinished(true);
      const score = { correct: myTurns - mistakes.size, total: myTurns };
      onDone(score);
      return;
    }
    if (!waitingForMe) {
      const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : 900);
      return () => clearTimeout(t);
    }
  }, [shown, waitingForMe, finished]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [shown, wrong]);

  const choose = (opt: string) => {
    if (!next) return;
    if (opt === next.pap) {
      if (sound) playCorrect();
      if (!mistakes.has(shown)) answer([], true);
      setWrong(null);
      setShowHint(false);
      setShown((s) => s + 1);
    } else {
      if (sound) playWrong();
      if (!mistakes.has(shown)) answer([], false);
      setMistakes((m) => new Set(m).add(shown));
      setWrong(opt);
      setShowHint(true);
    }
  };

  const turn = waitingForMe ? turns[shown] : undefined;
  const score = myTurns - mistakes.size;

  return (
    <div className="flex min-h-[calc(100dvh-2rem)] flex-col">
      <div className="flex items-center gap-3 pb-2 pt-4">
        <button onClick={onExit} className="rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Stoppen">
          <Icon name="close" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{c.emoji} {c.title}</p>
          <p className="truncate text-xs text-slate-500">{c.situation}</p>
        </div>
      </div>

      <ol className="grid flex-1 content-start gap-3 pb-72 pt-3" data-testid="chat">
        {c.lines.slice(0, shown).map((l, i) => {
          const me = l.speaker === ME;
          return (
            <li key={i} className={`flex animate-pop ${me ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-3xl px-4 py-3 shadow-sm ${me ? 'rounded-br-md bg-lagoon-600 text-white' : 'rounded-bl-md bg-white ring-1 ring-slate-900/5'}`}>
                <p className={`text-xs font-semibold ${me ? 'text-lagoon-100' : 'text-sea-600'}`}>{l.speaker}</p>
                <div className="flex items-start gap-2">
                  <p className="flex-1 text-[17px] font-semibold">{l.pap}</p>
                  <AudioButton src={l.audio} className="h-8 w-8" />
                </div>
                <p className={`mt-0.5 text-sm ${me ? 'text-lagoon-50/90' : 'text-slate-500'}`}>{l.nl}</p>
                {l.review && <ReviewFlag show note={l.note} small />}
              </div>
            </li>
          );
        })}
        {!finished && !waitingForMe && shown > 0 && (
          <li className="flex justify-start">
            <span className="rounded-full bg-white px-4 py-2 text-slate-400 ring-1 ring-slate-900/5">•••</span>
          </li>
        )}
        <div ref={bottom} />
      </ol>

      {turn && next && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur safe-bottom" data-testid="chat-choices">
          <div className="mx-auto max-w-xl px-4 pb-4 pt-3">
            <p className="text-sm font-semibold text-lagoon-700">Jouw beurt – wat zeg je?</p>
            {showHint && (
              <p className="mt-1 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900" data-testid="chat-hint">
                💡 Je wilt zeggen: <strong>{next.nl}</strong>
              </p>
            )}
            <div className="mt-2 grid gap-2">
              {turn.options.map((o) => (
                <button
                  key={o}
                  onClick={() => choose(o)}
                  data-testid="chat-option"
                  data-correct={o === next.pap ? '1' : '0'}
                  className={`option !py-3 text-[15px] ${wrong === o ? 'animate-shake border-rose-400 bg-rose-50 text-rose-800' : 'hover:border-lagoon-300'}`}
                >
                  {o}
                </button>
              ))}
            </div>
            {!showHint && (
              <button className="mt-2 text-sm font-semibold text-sea-700" onClick={() => setShowHint(true)}>
                Hint: wat wil ik zeggen?
              </button>
            )}
          </div>
        </div>
      )}

      {finished && (
        <div className="card mb-6 animate-pop text-center" data-testid="chat-finished">
          <p className="text-4xl">{score === myTurns ? '🌴' : '🐠'}</p>
          <h2 className="mt-2 text-2xl font-bold">{score === myTurns ? 'Masha bon!' : 'Bon trabou!'}</h2>
          <p className="mt-1 text-slate-500">
            {score} van {myTurns} beurten in één keer goed
          </p>
          <button className="btn-primary mt-5 w-full" onClick={onExit} data-testid="chat-done">
            Klaar
          </button>
        </div>
      )}
    </div>
  );
}
