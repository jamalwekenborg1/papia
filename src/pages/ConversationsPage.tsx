import { Link } from 'react-router-dom';
import { categoryById, conversations } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useProgress } from '../state/ProgressContext';

export default function ConversationsPage() {
  const { progress } = useProgress();
  return (
    <div>
      <PageHeader title="Gesprekken" subtitle={`${conversations.length} praktische situaties`} back="/meer" />
      <div className="grid gap-3">
        {conversations.map((c) => {
          const done = progress.conversationsDone.includes(c.id);
          return (
            <Link key={c.id} to={`/gesprekken/${c.id}`} className="card flex items-center gap-4 !p-4 transition active:scale-[0.99]" data-testid="conversation-link">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sea-50 text-2xl">{c.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{c.title}</p>
                <p className="truncate text-sm text-slate-500">
                  {categoryById[c.category].title} · {c.lines.length} zinnen
                </p>
              </div>
              {done && (
                <span className="rounded-full bg-lagoon-500 p-1 text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
