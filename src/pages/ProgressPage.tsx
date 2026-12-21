import { useRef, useState } from 'react';
import { categories, grammarQuestions, lessons, responseById, responses, sentenceById, words, wordById } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import { itemCategory, questionBank } from '../lib/questions';
import { countDue } from '../lib/srs';
import { computeBadges } from '../lib/badges';
import { currentStreak } from '../state/progress';
import { useProgress } from '../state/ProgressContext';

function label(id: string): { pap: string; nl: string } {
  const w = wordById[id] ?? sentenceById[id];
  if (w) return { pap: w.pap, nl: w.nl };
  const r = responseById[id];
  if (r) return { pap: `${r.prompt} → ${r.reply}`, nl: r.replyNl };
  const g = grammarQuestions.find((q) => q.id === id);
  return g ? { pap: g.prompt.replace('___', g.answer), nl: g.hint } : { pap: id, nl: '' };
}

export default function ProgressPage() {
  const { progress, update, reset, importData, learnedGrammar } = useProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const stats = Object.entries(progress.items);
  const learnedWords = words.filter((w) => (progress.items[w.id]?.box ?? 0) >= 2).length;
  const accuracy = progress.totals.answered ? Math.round((progress.totals.correct / progress.totals.answered) * 100) : 0;
  const hardest = stats
    .filter(([, s]) => s.wrong > 0)
    .sort((a, b) => b[1].wrong - a[1].wrong || a[1].box - b[1].box)
    .slice(0, 8);
  const bankSize = questionBank().length;
  const badges = computeBadges(progress, learnedGrammar.size);
  const unlocked = badges.filter((b) => b.unlocked).length;

  const exportData = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `papia-voortgang-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg('Back-up gedownload.');
  };

  const onImport = async (f: File | undefined) => {
    if (!f) return;
    const ok = importData(await f.text());
    setMsg(ok ? 'Voortgang hersteld!' : 'Dit bestand is geen geldige Papia-back-up.');
    if (fileRef.current) fileRef.current.value = '';
  };

  const tiles = [
    { v: progress.xp, l: 'XP totaal' },
    { v: currentStreak(progress), l: 'dagen streak' },
    { v: progress.bestStreak, l: 'beste streak' },
    { v: `${accuracy}%`, l: 'goed beantwoord' },
    { v: `${Object.keys(progress.completedLessons).length}/${lessons.length}`, l: 'lessen' },
    { v: `${learnedWords}/${words.length}`, l: 'woorden geleerd' },
    { v: countDue(progress.items), l: 'te herhalen' },
    { v: `${learnedGrammar.size}/15`, l: 'grammatica' }
  ];

  return (
    <div>
      <PageHeader title="Voortgang" back="/meer" />
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t) => (
          <div key={t.l} className="card !p-4">
            <p className="text-2xl font-bold text-lagoon-700">{t.v}</p>
            <p className="text-sm text-slate-500">{t.l}</p>
          </div>
        ))}
      </div>

      <section className="card mt-5" data-testid="badges">
        <div className="flex items-baseline justify-between">
          <h2 className="font-bold">Prestaties</h2>
          <span className="text-sm text-slate-500">
            {unlocked}/{badges.length}
          </span>
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <li key={b.id} className={`rounded-2xl p-3 text-center ${b.unlocked ? 'bg-amber-50 ring-1 ring-amber-200' : 'bg-slate-50 opacity-60'}`} title={b.description} data-unlocked={b.unlocked ? '1' : '0'}>
              <p className={`text-3xl ${b.unlocked ? '' : 'grayscale'}`}>{b.emoji}</p>
              <p className="mt-1 text-xs font-bold leading-tight">{b.title}</p>
              <p className="mt-0.5 text-[10px] leading-tight text-slate-500">{b.description}</p>
              {!b.unlocked && <ProgressBar value={b.progress * 100} max={100} className="mt-1.5 !h-1.5" />}
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-5">
        <h2 className="font-bold">Per categorie</h2>
        <ul className="mt-3 grid gap-3">
          {categories.map((c) => {
            const ids = stats.filter(([id]) => itemCategory(id) === c.id);
            const strong = ids.filter(([, s]) => s.box >= 2).length;
            const total =
              words.filter((w) => w.category === c.id).length +
              Object.values(sentenceById).filter((s) => s.category === c.id).length +
              responses.filter((r) => r.category === c.id).length;
            return (
              <li key={c.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>
                    {c.emoji} {c.title}
                  </span>
                  <span className="text-slate-500">
                    {strong}/{total}
                  </span>
                </div>
                <ProgressBar value={strong} max={total} />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card mt-5">
        <h2 className="font-bold">Moeilijkste items</h2>
        {hardest.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Nog geen fouten gemaakt. Masha bon!</p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100">
            {hardest.map(([id, s]) => {
              const l = label(id);
              return (
                <li key={id} className="flex items-center gap-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{l.pap}</p>
                    <p className="truncate text-sm text-slate-500">{l.nl}</p>
                  </div>
                  <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">{s.wrong}× fout</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="card mt-5 grid gap-4">
        <h2 className="font-bold">Instellingen</h2>
        <label className="flex items-center justify-between gap-3">
          <span>Dagdoel</span>
          <select
            value={progress.dailyGoal}
            onChange={(e) => update((p) => ({ ...p, dailyGoal: Number(e.target.value) }))}
            className="rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200"
            data-testid="daily-goal"
          >
            {[20, 50, 100, 150, 250].map((n) => (
              <option key={n} value={n}>
                {n} XP
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center justify-between gap-3">
          <span>Toon "controle"-labels bij twijfelachtige vertalingen</span>
          <input
            type="checkbox"
            className="h-5 w-5 accent-lagoon-600"
            checked={progress.settings.showReviewFlags}
            onChange={(e) => update((p) => ({ ...p, settings: { ...p.settings, showReviewFlags: e.target.checked } }))}
          />
        </label>
        <label className="flex items-center justify-between gap-3">
          <span>Geluid bij goed/fout</span>
          <input
            type="checkbox"
            className="h-5 w-5 accent-lagoon-600"
            checked={progress.settings.feedbackSound}
            onChange={(e) => update((p) => ({ ...p, settings: { ...p.settings, feedbackSound: e.target.checked } }))}
          />
        </label>
      </section>

      <section className="card mt-5 grid gap-3">
        <h2 className="font-bold">Back-up</h2>
        <p className="text-sm text-slate-500">Je voortgang staat alleen op dit apparaat. Maak een back-up om hem over te zetten.</p>
        <button className="btn-ghost" onClick={exportData} data-testid="export">
          <Icon name="download" className="h-5 w-5" /> Exporteren
        </button>
        <label className="btn-ghost cursor-pointer">
          <Icon name="upload" className="h-5 w-5" /> Importeren
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} data-testid="import" />
        </label>
        <button
          className="btn bg-rose-50 text-rose-700 ring-1 ring-rose-200"
          onClick={() => {
            if (window.confirm('Weet je zeker dat je alle voortgang wilt wissen?')) {
              reset();
              setMsg('Voortgang gewist.');
            }
          }}
          data-testid="reset"
        >
          Alle voortgang wissen
        </button>
        {msg && <p className="text-center text-sm font-semibold text-lagoon-700" data-testid="settings-msg">{msg}</p>}
      </section>
      <p className="mt-5 text-center text-xs text-slate-400">
        Databank: {words.length} flitskaarten · {bankSize} herhalingsvragen · {lessons.length} lessen
      </p>
    </div>
  );
}
