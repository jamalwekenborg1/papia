import { Link } from 'react-router-dom';
import { categoryById, grammarTopics, lessons } from '../data';
import Icon from '../components/Icon';
import { Ring } from '../components/ProgressBar';
import { addDays, dayKey } from '../lib/date';
import { countDue } from '../lib/srs';
import { wordOfTheDay } from '../lib/daily';
import { AudioButton } from '../components/AudioPlayer';
import { currentStreak, todayActivity } from '../state/progress';
import { useProgress } from '../state/ProgressContext';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return { pap: 'Bon dia!', nl: 'Goedemorgen' };
  if (h < 18) return { pap: 'Bon tardi!', nl: 'Goedemiddag' };
  return { pap: 'Bon nochi!', nl: 'Goedenavond' };
}

export default function Dashboard() {
  const { progress } = useProgress();
  const today = dayKey();
  const todayXp = progress.xpByDay[today] ?? 0;
  const streak = currentStreak(progress, today);
  const due = countDue(progress.items);
  const act = todayActivity(progress, today);
  const next = lessons.find((l) => !progress.completedLessons[l.id]);
  const done = lessons.filter((l) => progress.completedLessons[l.id]).length;
  const g = greeting();
  const wotd = wordOfTheDay(today);

  const plan = [
    {
      label: next ? `Les: ${next.title}` : 'Herhaal een les naar keuze',
      sub: next ? `${categoryById[next.category].emoji} ${categoryById[next.category].title}` : 'Alle lessen afgerond 🎉',
      to: next ? `/les/${next.id}` : '/lessen',
      done: act.lessons > 0
    },
    {
      label: 'Herhalingsmodus',
      sub: due > 0 ? `${due} items wachten op herhaling` : 'Geen nieuwe grammatica, alleen herhalen',
      to: '/oefen/herhaling',
      done: act.reviews > 0
    },
    { label: '10 flitskaarten', sub: `${Math.min(act.cards, 10)}/10 vandaag`, to: '/kaarten', done: act.cards >= 10 }
  ];

  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const maxXp = Math.max(progress.dailyGoal, ...week.map((d) => progress.xpByDay[d] ?? 0));
  const dayNames = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];

  return (
    <div className="pt-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{g.nl}</p>
          <h1 className="text-3xl font-bold text-slate-900">{g.pap}</h1>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-bold text-orange-500 shadow-sm ring-1 ring-slate-900/5" data-testid="streak">
          <Icon name="flame" fill className="h-5 w-5" />
          {streak}
        </div>
      </header>

      <section className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-lagoon-500 via-lagoon-600 to-sea-600 p-5 text-white shadow-lg">
        <div className="flex items-center gap-5">
          <Ring value={todayXp} max={progress.dailyGoal}>
            <span className="text-2xl font-bold" data-testid="today-xp">{todayXp}</span>
            <span className="text-[10px] uppercase opacity-80">/ {progress.dailyGoal} XP</span>
          </Ring>
          <div className="flex-1">
            <p className="text-sm opacity-80">Dagdoel</p>
            <p className="text-lg font-bold leading-tight">
              {todayXp >= progress.dailyGoal ? 'Dagdoel gehaald! 🎉' : `Nog ${progress.dailyGoal - todayXp} XP te gaan`}
            </p>
            <div className="mt-3 flex gap-4 text-sm">
              <span><strong>{progress.xp}</strong> XP totaal</span>
              <span><strong>{done}</strong>/{lessons.length} lessen</span>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between gap-1.5">
          {week.map((d) => {
            const v = progress.xpByDay[d] ?? 0;
            const [y, m, dd] = d.split('-').map(Number);
            return (
              <div key={d} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex h-12 w-full items-end rounded-md bg-white/15">
                  <div className="w-full rounded-md bg-white/90" style={{ height: `${Math.max(v ? 8 : 0, (v / maxXp) * 100)}%` }} />
                </div>
                <span className={`text-[10px] ${d === today ? 'font-bold' : 'opacity-70'}`}>{dayNames[new Date(y, m - 1, dd).getDay()]}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-bold">Vandaag</h2>
        <div className="grid gap-3">
          {plan.map((p) => (
            <Link key={p.label} to={p.to} className="card flex items-center gap-4 !p-4 transition active:scale-[0.99]">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${p.done ? 'bg-lagoon-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                <Icon name={p.done ? 'check' : 'play'} className="h-5 w-5" fill={!p.done} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{p.label}</p>
                <p className="truncate text-sm text-slate-500">{p.sub}</p>
              </div>
              <Icon name="back" className="h-5 w-5 rotate-180 text-slate-300" />
            </Link>
          ))}
        </div>
      </section>

      <section className="card mt-6 border-l-4 border-sea-400" data-testid="word-of-the-day">
        <p className="text-xs font-bold uppercase tracking-wide text-sea-600">Woord van de dag</p>
        <div className="mt-1 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-2xl font-bold text-lagoon-800">{wotd.word.pap}</p>
            <p className="text-slate-500">{wotd.word.nl}</p>
          </div>
          <AudioButton src={wotd.word.audio} />
        </div>
        {wotd.example && (
          <p className="mt-3 rounded-2xl bg-sea-50 px-3 py-2 text-sm">
            <span className="font-semibold text-sea-900">{wotd.example.pap}</span>
            <span className="text-slate-500"> – {wotd.example.nl}</span>
          </p>
        )}
      </section>

      <section className="mt-6 grid grid-cols-2 gap-3">
        {[
          { to: '/gespreksbasis', icon: 'chat', label: 'Gespreksbasis', sub: 'Beginnen & terugpraten', c: 'text-rose-600 bg-rose-50' },
          { to: '/oefen/reply', icon: 'refresh', label: 'Wat antwoord je?', sub: 'Snel reageren', c: 'text-orange-600 bg-orange-50' },
          { to: '/grammatica', icon: 'lightbulb', label: 'Grammatica', sub: `${grammarTopics.length} onderwerpen`, c: 'text-amber-600 bg-amber-50' },
          { to: '/ezelsbruggetjes', icon: 'star', label: 'Ezelsbruggetjes', sub: 'Slim onthouden', c: 'text-yellow-700 bg-yellow-50' },
          { to: '/oefen/grammar', icon: 'check', label: 'Grammatica-training', sub: 'Goed of fout & ombouwen', c: 'text-violet-600 bg-violet-50' },
          { to: '/gesprekken', icon: 'chat', label: 'Gesprekken', sub: 'Op vakantie', c: 'text-sea-600 bg-sea-50' },
          { to: '/oefenen', icon: 'target', label: 'Oefenen', sub: 'Kies je oefening', c: 'text-lagoon-600 bg-lagoon-50' },
          { to: '/zinsbouw', icon: 'cards', label: 'Zinsbouw', sub: 'Zo bouw je een zin', c: 'text-indigo-600 bg-indigo-50' }
        ].map((t) => (
          <Link key={t.to} to={t.to} className="card !p-4 transition active:scale-[0.98]">
            <div className={`mb-3 inline-flex rounded-xl p-2 ${t.c}`}>
              <Icon name={t.icon} className="h-6 w-6" />
            </div>
            <p className="font-semibold">{t.label}</p>
            <p className="text-sm text-slate-500">{t.sub}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
