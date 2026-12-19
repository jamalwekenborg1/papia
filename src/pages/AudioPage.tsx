import { useEffect, useMemo, useState } from 'react';
import { audioLibrary, conversations, grammarTopics, sentences, words } from '../data';
import AudioPlayer from '../components/AudioPlayer';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';

interface Track {
  id: string;
  title: string;
  sub?: string;
  src: string;
}

/** Verzamel alle audio uit de databank. */
function collect(): Track[] {
  const t: Track[] = audioLibrary.map((a) => ({ id: a.id, title: a.title, sub: a.description, src: a.src }));
  words.forEach((w) => w.audio && t.push({ id: w.id, title: w.pap, sub: w.nl, src: w.audio }));
  sentences.forEach((s) => s.audio && t.push({ id: s.id, title: s.pap, sub: s.nl, src: s.audio }));
  grammarTopics.forEach((g) => g.examples.forEach((e, i) => e.audio && t.push({ id: `${g.id}-${i}`, title: e.pap, sub: e.nl, src: e.audio })));
  conversations.forEach((c) => {
    if (c.audio) t.push({ id: c.id, title: c.title, sub: 'Heel gesprek', src: c.audio });
    c.lines.forEach((l, i) => l.audio && t.push({ id: `${c.id}-${i}`, title: l.pap, sub: l.nl, src: l.audio }));
  });
  return t;
}

export default function AudioPage() {
  const tracks = useMemo(collect, []);
  const [current, setCurrent] = useState<Track | null>(tracks[0] ?? null);
  const [local, setLocal] = useState<Track[]>([]);

  useEffect(() => () => local.forEach((l) => URL.revokeObjectURL(l.src)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const added = Array.from(files).map((f, i) => ({
      id: `local-${Date.now()}-${i}`,
      title: f.name.replace(/\.[^.]+$/, ''),
      sub: 'Eigen bestand (alleen deze sessie)',
      src: URL.createObjectURL(f)
    }));
    setLocal((l) => [...l, ...added]);
    setCurrent(added[0]);
  };

  return (
    <div>
      <PageHeader title="Audio" subtitle="Luister, pauzeer en herhaal" back="/meer" />

      {current ? (
        <AudioPlayer key={current.id} src={current.src} title={current.title} />
      ) : (
        <p className="card text-slate-500">Nog geen audio gekozen.</p>
      )}

      <label className="btn-ghost mt-4 w-full cursor-pointer">
        <Icon name="upload" className="h-5 w-5" />
        Eigen MP3 openen
        <input type="file" accept="audio/mpeg,audio/mp3,audio/*" multiple className="hidden" onChange={(e) => onFiles(e.target.files)} data-testid="audio-file" />
      </label>

      <h2 className="mb-2 mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">Afspeellijst ({tracks.length + local.length})</h2>
      <ul className="grid gap-2">
        {[...local, ...tracks].map((t) => (
          <li key={t.id}>
            <button
              onClick={() => setCurrent(t)}
              className={`card flex w-full items-center gap-3 !p-3 text-left ${current?.id === t.id ? '!ring-2 !ring-sea-400' : ''}`}
              data-testid="track"
            >
              <span className="rounded-full bg-sea-50 p-2 text-sea-600">
                <Icon name="music" className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{t.title}</span>
                {t.sub && <span className="block truncate text-sm text-slate-500">{t.sub}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="card mt-6 text-sm text-slate-600">
        <p className="font-semibold text-slate-800">Eigen opnames toevoegen</p>
        <p className="mt-1">
          Zet MP3-bestanden in <code className="rounded bg-slate-100 px-1">public/audio/</code> en koppel ze in de databank met het veld{' '}
          <code className="rounded bg-slate-100 px-1">audio</code>. Zie <strong>DATABANK.md</strong>. Toegevoegde bestanden werken daarna ook offline.
        </p>
      </div>
    </div>
  );
}
