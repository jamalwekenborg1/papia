import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/** Maakt een pad uit de databank (bijv. "audio/x.mp3") bruikbaar, ook als de app in een submap draait. */
export function resolveAudio(src: string): string {
  if (/^(blob:|data:|https?:)/.test(src)) return src;
  return import.meta.env.BASE_URL + src.replace(/^\.?\//, '');
}

function fmt(sec: number) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Volledige MP3-speler: afspelen/pauzeren, opnieuw, herhalen (loop),
 * snelheid en zoeken.
 */
export default function AudioPlayer({ src, title, compact = false }: { src: string; title?: string; compact?: boolean }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [rate, setRate] = useState(1);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    setPlaying(false);
    setTime(0);
    setError(false);
  }, [src]);

  useEffect(() => {
    if (ref.current) ref.current.loop = loop;
  }, [loop]);
  useEffect(() => {
    if (ref.current) ref.current.playbackRate = rate;
  }, [rate]);

  const toggle = async () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
      } catch {
        setError(true);
      }
    } else a.pause();
  };

  const restart = async () => {
    const a = ref.current;
    if (!a) return;
    a.currentTime = 0;
    try {
      await a.play();
    } catch {
      setError(true);
    }
  };

  return (
    <div className={`rounded-2xl bg-gradient-to-br from-sea-50 to-lagoon-50 ring-1 ring-sea-100 ${compact ? 'p-3' : 'p-4'}`} data-testid="audio-player">
      <audio
        ref={ref}
        src={resolveAudio(src)}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDur(e.currentTarget.duration);
          e.currentTarget.playbackRate = rate;
        }}
        onError={() => setError(true)}
      />
      {title && <p className="mb-2 truncate text-sm font-semibold text-sea-900">{title}</p>}
      {error ? (
        <p className="text-sm text-rose-600">Audiobestand niet gevonden of niet afspeelbaar.</p>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sea-600 text-white shadow" aria-label={playing ? 'Pauzeren' : 'Afspelen'}>
              <Icon name={playing ? 'pause' : 'play'} fill className="h-5 w-5" />
            </button>
            <button onClick={restart} className="rounded-full p-2 text-sea-700 hover:bg-white" aria-label="Opnieuw afspelen">
              <Icon name="restart" className="h-5 w-5" />
            </button>
            <button
              onClick={() => setLoop((l) => !l)}
              className={`rounded-full p-2 ${loop ? 'bg-sea-600 text-white' : 'text-sea-700 hover:bg-white'}`}
              aria-label="Herhalen aan/uit"
              aria-pressed={loop}
            >
              <Icon name="repeat" className="h-5 w-5" />
            </button>
            <button
              onClick={() => setRate((r) => (r === 1 ? 0.75 : r === 0.75 ? 0.5 : 1))}
              className="ml-auto rounded-full bg-white px-2.5 py-1 text-xs font-bold text-sea-800 ring-1 ring-sea-200"
              aria-label="Afspeelsnelheid"
            >
              {rate}×
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs tabular-nums text-sea-800">
            <span>{fmt(time)}</span>
            <input
              type="range"
              min={0}
              max={dur || 0}
              step={0.05}
              value={Math.min(time, dur || 0)}
              onChange={(e) => {
                if (ref.current) ref.current.currentTime = Number(e.target.value);
                setTime(Number(e.target.value));
              }}
              className="h-1.5 flex-1 accent-sea-600"
              aria-label="Positie"
            />
            <span>{fmt(dur)}</span>
          </div>
        </>
      )}
    </div>
  );
}

/** Kleine luidsprekerknop voor één woord/zin. Toont niets zonder audio. */
export function AudioButton({ src, className = '' }: { src?: string; className?: string }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  if (!src) return null;
  const play = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!ref.current) {
      ref.current = new Audio(resolveAudio(src));
      ref.current.onended = () => setPlaying(false);
      ref.current.onpause = () => setPlaying(false);
      ref.current.onerror = () => setError(true);
    }
    const a = ref.current;
    if (!a.paused) {
      a.pause();
      return;
    }
    a.currentTime = 0;
    try {
      setPlaying(true);
      await a.play();
    } catch {
      setPlaying(false);
      setError(true);
    }
  };
  return (
    <button
      onClick={play}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${
        error ? 'bg-rose-50 text-rose-500' : playing ? 'bg-sea-600 text-white' : 'bg-sea-50 text-sea-700'
      } ${className}`}
      aria-label={error ? 'Audio niet beschikbaar' : 'Uitspraak afspelen'}
      title={error ? 'Audio niet beschikbaar' : 'Afspelen'}
    >
      <Icon name="speaker" className="h-5 w-5" />
    </button>
  );
}
