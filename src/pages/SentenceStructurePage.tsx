import { useState } from 'react';
import { Link } from 'react-router-dom';
import { blockSentenceById, blockSentences, blueprint, buildSteps, grammarTopics, slotInfo, type BlockSentence } from '../data';
import PageHeader from '../components/PageHeader';
import ReviewFlag from '../components/ReviewFlag';

/** Een zin als rij gekleurde blokken. */
function Blocks({ s, highlight }: { s: BlockSentence; highlight?: Set<string> }) {
  return (
    <div className="flex flex-wrap gap-1.5" data-testid="blocks">
      {s.parts.map((p, i) => {
        const isNew = highlight?.has(`${p.role}:${p.text}`);
        return (
          <span
            key={i}
            className={`flex flex-col rounded-xl px-2.5 py-1.5 ring-1 ${slotInfo[p.role].color} ${isNew ? 'animate-pop ring-2' : ''}`}
          >
            <span className="font-bold">{p.text}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide opacity-70">{slotInfo[p.role].label}</span>
          </span>
        );
      })}
    </div>
  );
}

/** Zin als tekst, met leesteken van de Nederlandse vertaling. */
function sentenceText(s: BlockSentence): string {
  const txt = s.parts.map((p) => p.text).join(' ');
  if (/[.!?]$/.test(txt)) return txt;
  return txt + (s.nl.trim().endsWith('?') ? '?' : s.nl.trim().endsWith('!') ? '!' : '.');
}

const RULES = [
  { title: 'Wie doet wat, waar en wanneer?', text: 'Stel die vraag en zet de antwoorden in díe volgorde.' },
  { title: 'Het werkwoord verandert nooit', text: 'Mi kome, bo kome, nan kome – de tijd zit in ta, a of lo.' },
  { title: 'No staat direct na de persoon', text: 'Mi no ta… / Mi no a… / Mi no por…' },
  { title: 'Nooit omdraaien', text: 'Ook niet in een vraag, na ayera, na si of na ora: de persoon blijft vóór het werkwoord.' },
  { title: 'Beschrijving áchter het woord', text: 'un kas grandi, un serbes friu.' },
  { title: 'Koppelwoord + gewone zin', text: 'i, pero, pasobra, ku, si, ora – daarna gewoon dezelfde volgorde.' }
];

export default function SentenceStructurePage() {
  const [step, setStep] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const cur = blockSentenceById[buildSteps[step].block];
  const prev = step > 0 ? blockSentenceById[buildSteps[step - 1].block] : undefined;
  const prevKeys = new Set(prev?.parts.map((p) => `${p.role}:${p.text}`) ?? []);
  const newKeys = new Set(cur.parts.map((p) => `${p.role}:${p.text}`).filter((k) => !prevKeys.has(k)));
  const topics = grammarTopics.filter((g) => g.group === 'zinnen');
  const slots = Array.from(new Set(blueprint));

  return (
    <div>
      <PageHeader title="Zinsbouw" subtitle="Zo bouw je een Papiamentse zin" back="/grammatica" />

      <section className="card">
        <h2 className="font-bold">📐 De bouwtekening</h2>
        <p className="mt-1 text-sm text-slate-500">Elke zin volgt dezelfde rij blokken. Lege blokken laat je gewoon weg.</p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5" data-testid="blueprint">
          {blueprint.map((r, i) => (
            <span key={i} className={`rounded-xl px-2.5 py-1.5 text-center ring-1 ${slotInfo[r].color} ${i === 0 || i === blueprint.length - 1 ? 'border border-dashed border-current/30 opacity-80' : ''}`}>
              <span className="block text-sm font-bold">{slotInfo[r].label}</span>
              <span className="block text-[10px] opacity-70">{slotInfo[r].question}</span>
            </span>
          ))}
        </div>
        <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm text-amber-950 ring-1 ring-amber-200">
          💡 <strong>Wie doet wat, waar en wanneer?</strong> “Wanneer” is een boekensteun: vooraan óf achteraan.
        </p>
      </section>

      <section className="card mt-4" data-testid="build-steps">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">🧱 Stap voor stap</h2>
          <span className="text-xs font-semibold text-slate-400" data-testid="step-count">
            {step + 1}/{buildSteps.length}
          </span>
        </div>
        <p className="mt-2 font-semibold text-lagoon-800">{buildSteps[step].title}</p>
        <div className="mt-3">
          <Blocks s={cur} highlight={newKeys} />
        </div>
        <p className="mt-3 text-lg font-bold text-slate-900" data-testid="step-sentence">
          {sentenceText(cur)}
        </p>
        <p className="text-sm text-slate-500">{cur.nl}</p>
        <p className="mt-3 rounded-2xl bg-sea-50 p-3 text-sm text-sea-900">ℹ️ {buildSteps[step].tip}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn-ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0} data-testid="step-prev">
            ← Vorige
          </button>
          <button className="btn-primary" onClick={() => setStep((s) => s + 1)} disabled={step === buildSteps.length - 1} data-testid="step-next">
            Volgende →
          </button>
        </div>
      </section>

      <section className="card mt-4">
        <h2 className="font-bold">✅ Zes gouden regels</h2>
        <ol className="mt-3 grid gap-3">
          {RULES.map((r, i) => (
            <li key={r.title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lagoon-600 text-sm font-bold text-white">{i + 1}</span>
              <span>
                <span className="block font-semibold">{r.title}</span>
                <span className="block text-sm text-slate-500">{r.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-4 grid gap-3">
        <Link to="/oefen/blocks" className="btn-primary text-center" data-testid="practice-blocks">
          🧱 Oefen: bouw zinnen met blokken
        </Link>
        <Link to="/oefen/grammar" className="btn-ghost text-center">
          Grammatica-training
        </Link>
      </div>

      <section className="mt-6">
        <h2 className="mb-2 font-bold text-slate-700">📚 Onderwerpen over zinsbouw</h2>
        <div className="grid grid-cols-2 gap-3">
          {topics.map((g) => (
            <Link key={g.id} to={`/grammatica/${g.id}`} className="card !p-4" data-testid="structure-topic">
              <p className="truncate font-bold text-lagoon-700">{g.title}</p>
              <p className="text-sm text-slate-500">{g.meaning}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="card mt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">🔍 Zinnen ontleed</h2>
          <button className="text-sm font-semibold text-lagoon-700" onClick={() => setShowAll((v) => !v)} data-testid="toggle-analysed">
            {showAll ? 'Minder' : `Alle ${blockSentences.length}`}
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {slots.map((r) => (
            <span key={r} className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ring-1 ${slotInfo[r].color}`}>
              {slotInfo[r].label}
            </span>
          ))}
        </div>
        <ul className="mt-4 grid gap-4">
          {(showAll ? blockSentences : blockSentences.slice(8, 13)).map((s) => (
            <li key={s.id} data-testid="analysed-sentence">
              <Blocks s={s} />
              <p className="mt-1 text-sm text-slate-500">
                {s.nl} <ReviewFlag show={s.review} small />
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
