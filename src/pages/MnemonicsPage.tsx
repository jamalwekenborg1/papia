import { useState } from 'react';
import { Link } from 'react-router-dom';
import { grammarById, grammarGroups, grammarTopics, groupMnemonics, type GrammarGroup } from '../data';
import PageHeader from '../components/PageHeader';
import { useProgress } from '../state/ProgressContext';

/** Eén omdraaikaart: voorkant = woord, achterkant = betekenis + ezelsbruggetje. */
function MnemonicCard({ id }: { id: string }) {
  const g = grammarById[id as keyof typeof grammarById];
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flip h-44 w-full">
      <button
        className={`flip-inner relative h-full w-full text-left ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label={`Ezelsbruggetje ${g.title} omdraaien`}
        data-testid="mnemo-card"
      >
        <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center !p-3 text-center">
          <p className="text-xl font-bold text-lagoon-700">{g.title}</p>
          <p className="mt-2 text-xs text-slate-400">Tik om te draaien</p>
        </div>
        <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100 to-amber-200 p-3 text-amber-950 shadow">
          <p className="text-sm font-bold">{g.meaning}</p>
          <p className="mt-1 text-[13px] leading-snug">💡 {g.mnemonic}</p>
        </div>
      </button>
    </div>
  );
}

export default function MnemonicsPage() {
  const { learnedGrammar } = useProgress();
  const [open, setOpen] = useState<string | null>(groupMnemonics[0].id);
  const [group, setGroup] = useState<GrammarGroup | 'alle'>('alle');
  const cards = grammarTopics.filter((g) => group === 'alle' || g.group === group);

  return (
    <div>
      <PageHeader title="Ezelsbruggetjes" subtitle="Slim onthouden in plaats van stampen" back="/grammatica" />

      <div className="grid grid-cols-2 gap-3">
        <Link to="/oefen/ezelsbrug" className="btn-primary text-center" data-testid="mnemo-quiz">
          💡 Quiz
        </Link>
        <Link
          to={`/oefen/ezelsbrug${learnedGrammar.size >= 4 ? '?known=1' : ''}`}
          className="btn-ghost text-center text-sm"
          data-testid="mnemo-quiz-known"
        >
          Alleen geleerde
        </Link>
      </div>

      <h2 className="mt-6 font-bold text-slate-700">🧠 De grote geheugensteunen</h2>
      <p className="text-sm text-slate-500">Eén beeld voor een hele groep woordjes.</p>
      <div className="mt-3 grid gap-3">
        {groupMnemonics.map((m) => {
          const isOpen = open === m.id;
          return (
            <section key={m.id} className="card !p-0 overflow-hidden" data-testid="group-mnemonic">
              <button className="flex w-full items-center gap-3 p-4 text-left" onClick={() => setOpen(isOpen ? null : m.id)} aria-expanded={isOpen}>
                <span className="text-2xl">{m.emoji}</span>
                <span className="flex-1">
                  <span className="block font-bold">{m.title}</span>
                  <span className="block text-sm text-amber-800">{m.hook}</span>
                </span>
                <span className="text-slate-400">{isOpen ? '▴' : '▾'}</span>
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/60 p-4" data-testid="group-mnemonic-body">
                  <p className="text-sm text-slate-700">{m.explanation}</p>
                  <table className="mt-3 w-full text-sm">
                    <tbody>
                      {m.rows.map((r) => (
                        <tr key={r.pap} className="border-b border-slate-100 last:border-0">
                          <td className="py-1.5 pr-2 font-bold text-lagoon-700">{r.pap}</td>
                          <td className="py-1.5 pr-2">{r.nl}</td>
                          <td className="py-1.5 text-xs text-amber-800">{r.hint}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 rounded-2xl bg-white p-3 text-sm ring-1 ring-slate-900/5">
                    <span className="font-semibold text-sea-900">{m.example.pap}</span>
                    <span className="block text-slate-500">{m.example.nl}</span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.grammar.map((g) => (
                      <Link key={g} to={`/grammatica/${g}`} className="chip bg-lagoon-50 text-lagoon-800">
                        {grammarById[g].title} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <h2 className="mt-8 font-bold text-slate-700">🃏 Alle ezelsbruggetjes</h2>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
        {[{ id: 'alle' as const, title: 'Alle', emoji: '✨' }, ...grammarGroups].map((g) => (
          <button
            key={g.id}
            onClick={() => setGroup(g.id)}
            className={`chip shrink-0 ${group === g.id ? 'bg-lagoon-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}
          >
            {g.emoji} {g.title}
          </button>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {cards.map((g) => (
          <MnemonicCard key={g.id} id={g.id} />
        ))}
      </div>
    </div>
  );
}
