import { Link } from 'react-router-dom';
import { grammarGroups, grammarTopics } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { useProgress } from '../state/ProgressContext';

export default function GrammarPage() {
  const { learnedGrammar } = useProgress();
  const learnedCount = grammarTopics.filter((g) => learnedGrammar.has(g.id)).length;
  return (
    <div>
      <PageHeader title="Grammatica" subtitle={`${grammarTopics.length} onderwerpen · ${learnedCount} geleerd`} back="/meer" />
      <div className="grid grid-cols-2 gap-3">
        <Link to="/oefen/grammar" className="card !p-4 bg-gradient-to-br from-lagoon-500 to-sea-600 text-white" data-testid="grammar-training">
          <Icon name="target" className="h-6 w-6" />
          <p className="mt-2 font-bold">Grammatica-training</p>
          <p className="text-sm text-white/80">Invullen, goed/fout, ombouwen</p>
        </Link>
        <Link to="/ezelsbruggetjes" className="card !p-4 bg-gradient-to-br from-amber-100 to-amber-200 text-amber-950" data-testid="grammar-mnemonics">
          <span className="text-2xl">💡</span>
          <p className="mt-1 font-bold">Ezelsbruggetjes</p>
          <p className="text-sm text-amber-800">Slim onthouden</p>
        </Link>
        <Link to="/zinsbouw" className="card col-span-2 flex items-center gap-3 !p-4 bg-gradient-to-r from-indigo-50 to-sky-50 ring-1 ring-indigo-100" data-testid="grammar-structure">
          <span className="text-3xl">🏗️</span>
          <span className="flex-1">
            <span className="block font-bold text-indigo-950">Zinsbouw: zo bouw je een zin</span>
            <span className="block text-sm text-indigo-800">Bouwtekening, stap voor stap en zinnen ontleed</span>
          </span>
        </Link>
      </div>
      {grammarGroups.map((grp) => {
        const topics = grammarTopics.filter((g) => g.group === grp.id);
        if (!topics.length) return null;
        return (
          <section key={grp.id} className="mt-6">
            <h2 className="mb-2 font-bold text-slate-700">
              {grp.emoji} {grp.title}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {topics.map((g) => {
                const learned = learnedGrammar.has(g.id);
                return (
                  <Link key={g.id} to={`/grammatica/${g.id}`} className="card relative !p-4 transition active:scale-[0.98]" data-testid="grammar-link">
                    {learned && (
                      <span className="absolute right-3 top-3 rounded-full bg-lagoon-500 p-1 text-white">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                    )}
                    <p className="truncate pr-6 text-xl font-bold text-lagoon-700">{g.title}</p>
                    <p className="text-sm text-slate-500">{g.meaning}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
