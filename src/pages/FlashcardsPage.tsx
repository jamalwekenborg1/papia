import { useMemo, useState } from 'react';
import { categories, words, wordById, type CategoryId } from '../data';
import { AudioButton } from '../components/AudioPlayer';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import ReviewFlag from '../components/ReviewFlag';
import { shuffle } from '../lib/random';
import { pickByPriority } from '../lib/srs';
import { useProgress } from '../state/ProgressContext';

type Dir = 'nl-pap' | 'pap-nl';

export default function FlashcardsPage() {
  const { progress, flashcard } = useProgress();
  const [dir, setDir] = useState<Dir>('nl-pap');
  const [cat, setCat] = useState<CategoryId | 'alle'>('alle');
  const [order, setOrder] = useState<'slim' | 'willekeurig'>('slim');
  const [size, setSize] = useState(10);
  const [seed, setSeed] = useState(0);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ known: 0, unknown: 0 });

  const deck = useMemo(() => {
    const ids = words.filter((w) => cat === 'alle' || w.category === cat).map((w) => w.id);
    const n = Math.min(size, ids.length);
    return order === 'slim' ? pickByPriority(ids, progress.items, n) : shuffle(ids).slice(0, n);
  }, [cat, order, size, seed]); // eslint-disable-line react-hooks/exhaustive-deps

  const restart = () => {
    setSeed((s) => s + 1);
    setI(0);
    setFlipped(false);
    setScore({ known: 0, unknown: 0 });
  };

  const answer = (known: boolean) => {
    flashcard(deck[i], known);
    setScore((s) => (known ? { ...s, known: s.known + 1 } : { ...s, unknown: s.unknown + 1 }));
    setFlipped(false);
    setTimeout(() => setI((x) => x + 1), 260);
  };

  const finished = i >= deck.length;
  const w = wordById[deck[i]];
  const front = w ? (dir === 'nl-pap' ? w.nl : w.pap) : '';
  const back = w ? (dir === 'nl-pap' ? w.pap : w.nl) : '';

  return (
    <div>
      <PageHeader title="Flitskaarten" subtitle={`${words.length} kaarten · slim herhalen`} />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setDir((d) => (d === 'nl-pap' ? 'pap-nl' : 'nl-pap'));
            setFlipped(false);
          }}
          className="chip flex items-center gap-1.5 bg-white ring-slate-200"
          data-testid="direction"
        >
          <Icon name="swap" className="h-4 w-4" />
          {dir === 'nl-pap' ? 'NL → Papiamentu' : 'Papiamentu → NL'}
        </button>
        <select
          value={order}
          onChange={(e) => {
            setOrder(e.target.value as 'slim' | 'willekeurig');
            restart();
          }}
          className="chip bg-white ring-slate-200"
          aria-label="Volgorde"
        >
          <option value="slim">Slim (fouten eerst)</option>
          <option value="willekeurig">Willekeurig</option>
        </select>
        <select
          value={size}
          onChange={(e) => {
            setSize(Number(e.target.value));
            restart();
          }}
          className="chip bg-white ring-slate-200"
          aria-label="Aantal kaarten"
        >
          {[10, 20, 50, 200].map((n) => (
            <option key={n} value={n}>
              {n === 200 ? 'alle' : n}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => {
            setCat('alle');
            restart();
          }}
          className={`chip shrink-0 ${cat === 'alle' ? 'bg-lagoon-600 text-white ring-lagoon-600' : 'bg-white ring-slate-200'}`}
        >
          Alle
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setCat(c.id);
              restart();
            }}
            className={`chip shrink-0 ${cat === c.id ? 'bg-lagoon-600 text-white ring-lagoon-600' : 'bg-white ring-slate-200'}`}
          >
            {c.emoji} {c.title}
          </button>
        ))}
      </div>

      {finished ? (
        <div className="card mt-6 animate-pop text-center" data-testid="cards-finished">
          <p className="text-5xl">🏝️</p>
          <h2 className="mt-3 text-2xl font-bold">Stapel klaar!</h2>
          <p className="mt-1 text-slate-500">
            {score.known} gekend · {score.unknown} nog oefenen
          </p>
          <p className="mt-1 text-sm text-slate-400">Kaarten die je nog niet kende komen sneller terug.</p>
          <button className="btn-primary mt-6 w-full" onClick={restart} data-testid="cards-restart">
            Nieuwe stapel
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 flex items-center gap-3">
            <ProgressBar value={i} max={deck.length} />
            <span className="text-xs font-semibold tabular-nums text-slate-500">
              {i + 1}/{deck.length}
            </span>
          </div>
          <div className="flip mt-4 h-72 w-full">
            <div
              className={`flip-inner relative h-full w-full cursor-pointer ${flipped ? 'flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setFlipped((f) => !f)}
              data-testid="flashcard"
              aria-label="Kaart omdraaien"
            >
              <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{dir === 'nl-pap' ? 'Nederlands' : 'Papiamentu'}</p>
                <p className="mt-3 text-3xl font-bold text-slate-900" data-testid="card-front">
                  {front}
                </p>
                {dir === 'pap-nl' && <AudioButton src={w.audio} className="mt-3" />}
                <p className="absolute bottom-4 text-xs text-slate-400">Tik om om te draaien</p>
              </div>
              <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-lagoon-500 to-sea-600 p-5 text-center text-white shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">{dir === 'nl-pap' ? 'Papiamentu' : 'Nederlands'}</p>
                <p className="mt-3 text-3xl font-bold" data-testid="card-back">
                  {back}
                </p>
                {w.alt && <p className="mt-1 text-sm opacity-80">ook: {w.alt.join(', ')}</p>}
                {dir === 'nl-pap' && <AudioButton src={w.audio} className="mt-3" />}
                <div className="mt-2">
                  <ReviewFlag show={w.review} note={w.note} />
                </div>
                {w.review && w.note && progress.settings.showReviewFlags && <p className="mt-1 text-xs opacity-80">{w.note}</p>}
              </div>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="btn bg-rose-50 text-rose-700 ring-1 ring-rose-200" onClick={() => answer(false)} disabled={!flipped} data-testid="card-unknown">
              Nog niet
            </button>
            <button className="btn-primary" onClick={() => answer(true)} disabled={!flipped} data-testid="card-known">
              Wist ik!
            </button>
          </div>
          {!flipped && <p className="mt-2 text-center text-xs text-slate-400">Draai de kaart om en geef aan of je het wist.</p>}
        </>
      )}
    </div>
  );
}
