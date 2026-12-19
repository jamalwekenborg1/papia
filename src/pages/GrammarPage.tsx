import { Link } from 'react-router-dom';
import { grammarTopics } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useProgress } from '../state/ProgressContext';

export default function GrammarPage() {
  const { learnedGrammar } = useProgress();
  return (
    <div>
      <PageHeader title="Grammatica" subtitle="Met ezelsbruggetjes" back="/meer" />
      <div className="grid grid-cols-2 gap-3">
        {grammarTopics.map((g) => {
          const learned = learnedGrammar.has(g.id);
          return (
            <Link key={g.id} to={`/grammatica/${g.id}`} className="card relative !p-4 transition active:scale-[0.98]" data-testid="grammar-link">
              {learned && (
                <span className="absolute right-3 top-3 rounded-full bg-lagoon-500 p-1 text-white">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
              )}
              <p className="text-2xl font-bold text-lagoon-700">{g.title}</p>
              <p className="text-sm text-slate-500">{g.meaning}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
