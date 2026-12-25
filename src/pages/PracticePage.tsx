import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories, type CategoryId } from '../data';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import { countDue } from '../lib/srs';
import { useProgress } from '../state/ProgressContext';

const modes = [
  { id: 'mix', label: 'Mix', desc: 'Alle soorten vragen door elkaar', icon: 'shuffle' },
  { id: 'reply', label: 'Wat antwoord je?', desc: 'Reageer op wat iemand tegen je zegt', icon: 'chat' },
  { id: 'order', label: 'Gesprek op volgorde', desc: 'Zet de zinnen van een gesprek in de goede volgorde', icon: 'swap' },
  { id: 'blocks', label: 'Bouwen met blokken', desc: 'Zet de zinsdelen (wie, doet, wat, waar…) op hun plek', icon: 'cards' },
  { id: 'grammar', label: 'Grammatica-training', desc: 'Invullen, goed of fout en zinnen ombouwen', icon: 'lightbulb' },
  { id: 'judge', label: 'Goed of fout?', desc: 'Zie jij de grammaticafout?', icon: 'check' },
  { id: 'ezelsbrug', label: 'Ezelsbruggetjes-quiz', desc: 'Wat betekent dit grammaticawoord?', icon: 'star' },
  { id: 'mc', label: 'Meerkeuze', desc: 'Kies het juiste antwoord', icon: 'target' },
  { id: 'match', label: 'Woorden verbinden', desc: 'Koppel woord en betekenis', icon: 'swap' },
  { id: 'build', label: 'Zinnen bouwen', desc: 'Tik de woorden in de goede volgorde', icon: 'cards' },
  { id: 'translate', label: 'Vertalen', desc: 'Typ zelf de vertaling', icon: 'cards' }
];

export default function PracticePage() {
  const nav = useNavigate();
  const { progress, learnedGrammar } = useProgress();
  const [cat, setCat] = useState<CategoryId | 'alle'>('alle');
  const [known, setKnown] = useState(false);
  const due = countDue(progress.items);

  const go = (mode: string) => nav(`/oefen/${mode}?cat=${cat}${known ? '&known=1' : ''}`);

  return (
    <div>
      <PageHeader title="Oefenen" subtitle="Slim herhalen: fouten komen vaker terug" />

      <button
        onClick={() => nav('/oefen/herhaling')}
        className="w-full rounded-3xl bg-gradient-to-br from-sea-500 to-lagoon-600 p-5 text-left text-white shadow-lg transition active:scale-[0.99]"
        data-testid="review-mode"
      >
        <div className="flex items-center gap-3">
          <Icon name="refresh" className="h-8 w-8" />
          <div className="flex-1">
            <p className="text-xl font-bold">Herhalingsmodus</p>
            <p className="text-sm opacity-90">Geen nieuwe grammatica – alleen wat je al kent.</p>
          </div>
          {due > 0 && <span className="rounded-full bg-white px-2.5 py-1 text-sm font-bold text-sea-700">{due}</span>}
        </div>
        <p className="mt-3 text-xs opacity-80">
          Geleerde grammatica: {learnedGrammar.size ? Array.from(learnedGrammar).join(', ') : 'nog geen (alleen woordenschat)'}
        </p>
      </button>

      <h2 className="mb-2 mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">Categorie</h2>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setCat('alle')} className={`chip ${cat === 'alle' ? 'bg-lagoon-600 text-white ring-lagoon-600' : 'bg-white ring-slate-200'}`}>
          Alle
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`chip ${cat === c.id ? 'bg-lagoon-600 text-white ring-lagoon-600' : 'bg-white ring-slate-200'}`}
            data-testid={`cat-${c.id}`}
          >
            {c.emoji} {c.title}
          </button>
        ))}
      </div>

      <label className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
        <input type="checkbox" checked={known} onChange={(e) => setKnown(e.target.checked)} className="h-5 w-5 accent-lagoon-600" />
        <span className="text-sm">Alleen grammatica die ik al geleerd heb</span>
      </label>

      <h2 className="mb-2 mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">Soort oefening</h2>
      <div className="grid gap-3">
        {modes.map((m) => (
          <button key={m.id} onClick={() => go(m.id)} className="card flex items-center gap-4 !p-4 text-left transition active:scale-[0.99]" data-testid={`mode-${m.id}`}>
            <div className="rounded-xl bg-lagoon-50 p-2.5 text-lagoon-600">
              <Icon name={m.icon} />
            </div>
            <div>
              <p className="font-semibold">{m.label}</p>
              <p className="text-sm text-slate-500">{m.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
