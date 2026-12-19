import { Link } from 'react-router-dom';
import { categories, categoryById, grammarById, lessons } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import { useProgress } from '../state/ProgressContext';

export default function LessonsPage() {
  const { progress } = useProgress();
  const done = lessons.filter((l) => progress.completedLessons[l.id]).length;
  const nextId = lessons.find((l) => !progress.completedLessons[l.id])?.id;

  return (
    <div>
      <PageHeader title="Lessen" subtitle={`${done} van ${lessons.length} afgerond`} />
      <ProgressBar value={done} max={lessons.length} />
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => {
          const ls = lessons.filter((l) => l.category === c.id);
          const d = ls.filter((l) => progress.completedLessons[l.id]).length;
          return (
            <span key={c.id} className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${c.color}`}>
              {c.emoji} {d}/{ls.length}
            </span>
          );
        })}
      </div>
      <ol className="mt-5 grid gap-3">
        {lessons.map((l, i) => {
          const c = categoryById[l.category];
          const res = progress.completedLessons[l.id];
          const isNext = l.id === nextId;
          return (
            <li key={l.id}>
              <Link
                to={`/les/${l.id}`}
                className={`card flex items-center gap-4 !p-4 transition active:scale-[0.99] ${isNext ? 'ring-2 !ring-lagoon-400' : ''}`}
                data-testid="lesson-link"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold ${
                    res ? 'bg-lagoon-500 text-white' : isNext ? 'bg-sea-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {res ? <Icon name="check" className="h-6 w-6" /> : i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{l.title}</p>
                  <p className="truncate text-sm text-slate-500">
                    {c.emoji} {c.title}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {l.grammar.map((g) => (
                      <span key={g} className="rounded-md bg-amber-50 px-1.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                        nieuw: {grammarById[g].title}
                      </span>
                    ))}
                    {res && <span className="text-xs text-lagoon-700">beste score {res.bestScore}%</span>}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
