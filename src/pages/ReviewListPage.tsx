import { useMemo, useState } from 'react';
import { conversations, grammarQuestions, grammarTopics, responses, sentences, words } from '../data';
import PageHeader from '../components/PageHeader';

interface Flag {
  where: string;
  pap: string;
  nl: string;
  note?: string;
  id: string;
}

export default function ReviewListPage() {
  const flags = useMemo<Flag[]>(() => {
    const out: Flag[] = [];
    words.forEach((w) => w.review && out.push({ id: w.id, where: 'Woord', pap: w.pap, nl: w.nl, note: w.note }));
    sentences.forEach((s) => s.review && out.push({ id: s.id, where: 'Zin', pap: s.pap, nl: s.nl, note: s.note }));
    responses.forEach((r) => r.review && out.push({ id: r.id, where: 'Reactie', pap: `${r.prompt} → ${r.reply}`, nl: `${r.promptNl} → ${r.replyNl}`, note: r.note }));
    grammarQuestions.forEach((g) => g.review && out.push({ id: g.id, where: 'Grammaticavraag', pap: g.prompt.replace('___', g.answer), nl: g.hint, note: g.note }));
    grammarTopics.forEach((g) => g.examples.forEach((e, i) => e.review && out.push({ id: `${g.id}-ex${i}`, where: `Grammatica ${g.title}`, pap: e.pap, nl: e.nl })));
    conversations.forEach((c) =>
      c.lines.forEach((l, i) => l.review && out.push({ id: `${c.id}-${i}`, where: `Gesprek: ${c.title}`, pap: l.pap, nl: l.nl, note: l.note }))
    );
    return out;
  }, []);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = flags.map((f) => `[${f.id}] ${f.pap} = ${f.nl}${f.note ? ` (${f.note})` : ''}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      window.prompt('Kopieer de lijst:', text);
    }
  };

  return (
    <div>
      <PageHeader title="Ter controle" subtitle={`${flags.length} items`} back="/meer" />
      <p className="card text-sm text-slate-600">
        Deze vertalingen of spellingen zijn niet 100% bevestigd voor het <strong>Curaçaose</strong> Papiamentu. Laat ze nakijken door een
        moedertaalspreker en verwijder daarna <code className="rounded bg-slate-100 px-1">review: true</code> in de databank.
      </p>
      <button className="btn-ghost mt-4 w-full" onClick={copy} data-testid="copy-flags">
        {copied ? '✓ Gekopieerd' : 'Kopieer lijst voor controle'}
      </button>
      <ul className="mt-4 grid gap-2">
        {flags.map((f) => (
          <li key={f.id} className="card !p-4" data-testid="flag-item">
            <p className="text-xs font-semibold uppercase text-amber-700">{f.where}</p>
            <p className="mt-1 font-semibold">{f.pap}</p>
            <p className="text-sm text-slate-500">{f.nl}</p>
            {f.note && <p className="mt-1 text-xs text-amber-800">⚠ {f.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
