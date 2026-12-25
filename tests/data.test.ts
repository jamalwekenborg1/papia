import { describe, expect, it } from 'vitest';
import {
  conversations,
  grammarQuestions,
  grammarTopics,
  lessons,
  sentences,
  words,
  wordById,
  sentenceById,
  conversationById,
  categories,
  grammarById,
  grammarJudgments,
  grammarTransforms,
  groupMnemonics,
  blockSentences,
  blockSentenceById,
  buildSteps,
  slotInfo,
  responses,
  responseById
} from '../src/data';
import { questionBank, tokenize, buildFromSentence, lessonSession } from '../src/lib/questions';
import type { GrammarId } from '../src/data';

const REQUIRED_GRAMMAR: GrammarId[] = ['ta', 'a', 'lo', 'ke', 'mester', 'por', 'no', 'tin', 'pasobra', 'pero', 'i', 'unda', 'kiko', 'ken', 'kuantu'];

/** Komt een grammatica-marker voor in de tokens? "-nan" = achtervoegsel. */
function hasMarker(toks: string[], g: GrammarId): boolean {
  const markers = grammarById[g].markers;
  if (!markers.length) return true;
  return markers.some((m) => (m.startsWith('-') ? toks.some((t) => t.endsWith(m.slice(1)) && t.length > m.length) : toks.includes(m)));
}

function unique(ids: string[]) {
  return new Set(ids).size === ids.length;
}

describe('databank', () => {
  it('heeft minstens 100 flitskaarten', () => expect(words.length).toBeGreaterThanOrEqual(100));
  it('heeft minstens 150 herhalingsvragen', () => expect(questionBank().length).toBeGreaterThanOrEqual(150));
  it('heeft minstens 15 gesprekken', () => expect(conversations.length).toBeGreaterThanOrEqual(15));
  it('heeft alle 8 categorieën', () => expect(categories.length).toBe(8));

  it('heeft unieke ids', () => {
    expect(unique(words.map((x) => x.id))).toBe(true);
    expect(unique(sentences.map((x) => x.id))).toBe(true);
    expect(unique(grammarQuestions.map((x) => x.id))).toBe(true);
    expect(unique(grammarTopics.map((x) => x.id))).toBe(true);
    expect(unique(conversations.map((x) => x.id))).toBe(true);
    expect(unique(lessons.map((x) => x.id))).toBe(true);
  });

  it('dekt alle gevraagde grammatica', () => {
    const ids = grammarTopics.map((g) => g.id);
    for (const g of REQUIRED_GRAMMAR) {
      expect(ids).toContain(g);
      expect(grammarQuestions.filter((q) => q.grammar === g).length).toBeGreaterThanOrEqual(3);
      expect(grammarTopics.find((t) => t.id === g)!.mnemonic.length).toBeGreaterThan(5);
    }
  });

  it('alle 40 onderwerpen hebben uitleg, ezelsbruggetje en genoeg oefeningen', () => {
    expect(grammarTopics.length).toBeGreaterThanOrEqual(40);
    expect(unique(grammarTopics.map((g) => g.id))).toBe(true);
    for (const g of grammarTopics) {
      expect(g.mnemonic.length, g.id).toBeGreaterThan(10);
      expect(g.examples.length, g.id).toBeGreaterThanOrEqual(2);
      expect(grammarQuestions.filter((q) => q.grammar === g.id).length, g.id).toBeGreaterThanOrEqual(3);
      expect(lessons.some((l) => l.grammar.includes(g.id)), `${g.id} wordt in geen les geïntroduceerd`).toBe(true);
    }
  });

  it('"Goed of fout?"-zinnen zijn consistent', () => {
    expect(grammarJudgments.length).toBeGreaterThanOrEqual(30);
    expect(unique(grammarJudgments.map((j) => j.id))).toBe(true);
    for (const j of grammarJudgments) {
      expect(grammarById[j.grammar], j.id).toBeTruthy();
      if (j.correct) expect(j.fix, j.id).toBeUndefined();
      else {
        expect(j.fix, j.id).toBeTruthy();
        expect(j.fix, j.id).not.toBe(j.sentence);
      }
    }
    // Zowel goede als foute zinnen, zodat gokken niet werkt.
    const good = grammarJudgments.filter((j) => j.correct).length;
    expect(good).toBeGreaterThan(10);
    expect(grammarJudgments.length - good).toBeGreaterThan(10);
  });

  it('"Zin ombouwen"-opdrachten zijn consistent', () => {
    expect(grammarTransforms.length).toBeGreaterThanOrEqual(20);
    expect(unique(grammarTransforms.map((x) => x.id))).toBe(true);
    for (const x of grammarTransforms) {
      expect(x.answers.length, x.id).toBeGreaterThan(0);
      expect(x.answers, x.id).not.toContain(x.from);
      expect(grammarById[x.grammar], x.id).toBeTruthy();
    }
  });

  it('blokzinnen (zinsbouw) zijn geldig', () => {
    expect(blockSentences.length).toBeGreaterThanOrEqual(20);
    expect(unique(blockSentences.map((b) => b.id))).toBe(true);
    for (const b of blockSentences) {
      expect(b.parts.length, b.id).toBeGreaterThanOrEqual(2);
      for (const p of b.parts) {
        expect(p.text.trim(), b.id).not.toBe('');
        expect(slotInfo[p.role], `${b.id}: ${p.role}`).toBeTruthy();
      }
      for (const g of b.grammar) expect(grammarById[g], `${b.id}: ${g}`).toBeTruthy();
      // Blokken zijn uniek, anders is de volgorde niet eenduidig te controleren.
      const toks = tokenize(b.parts.map((p) => p.text).join(' ')).map((t) => t.toLowerCase());
      for (const g of b.grammar) expect(hasMarker(toks, g), `${b.id} mist ${g}`).toBe(true);
    }
    for (const s of buildSteps) expect(blockSentenceById[s.block], s.block).toBeTruthy();
    // Elk zinsbouw-onderwerp heeft blokzinnen om mee te oefenen.
    for (const g of grammarTopics.filter((x) => x.group === 'zinnen' && !['si', 'ora', 'aanwijzend', 'bijvnw'].includes(x.id))) {
      expect(blockSentences.some((b) => b.grammar.includes(g.id)), g.id).toBe(true);
    }
  });

  it('groeps-ezelsbruggetjes verwijzen naar bestaande grammatica', () => {
    expect(groupMnemonics.length).toBeGreaterThanOrEqual(6);
    for (const m of groupMnemonics) {
      expect(m.rows.length, m.id).toBeGreaterThanOrEqual(3);
      for (const g of m.grammar) expect(grammarById[g], `${m.id}: ${g}`).toBeTruthy();
    }
  });

  it('grammaticavragen hebben het antwoord in de opties', () => {
    for (const q of grammarQuestions) {
      expect(q.options).toContain(q.answer);
      expect(q.prompt).toContain('___');
    }
  });

  it('gemarkeerde grammatica in zinnen komt echt voor in de zin', () => {
    for (const s of sentences) {
      const toks = tokenize(s.pap).map((t) => t.toLowerCase());
      for (const g of s.grammar) {
        expect(hasMarker(toks, g), `${s.id} mist "${g}": ${s.pap}`).toBe(true);
      }
    }
  });

  it('zinnen met grammaticawoorden zijn ook getagd', () => {
    const tagged: GrammarId[] = ['a', 'lo', 'ke', 'mester', 'por', 'tin', 'pasobra', 'pero', 'unda', 'kiko', 'ken', 'kuantu'];
    for (const s of sentences) {
      const toks = tokenize(s.pap).map((t) => t.toLowerCase());
      for (const g of tagged) {
        if (g === 'por' && s.pap.toLowerCase().includes('por fabor') && toks.filter((t) => t === 'por').length === 1) continue;
        if (toks.includes(g)) expect(s.grammar, `${s.id} gebruikt "${g}" maar is niet getagd`).toContain(g);
      }
    }
  });

  it('heeft minstens 35 lessen en 40 reactieparen', () => {
    expect(lessons.length).toBeGreaterThanOrEqual(35);
    expect(responses.length).toBeGreaterThanOrEqual(40);
    expect(unique(responses.map((r) => r.id))).toBe(true);
  });

  it('grammatica-tags van reactieparen kloppen', () => {
    const tagged: GrammarId[] = ['a', 'lo', 'ke', 'mester', 'pasobra', 'pero', 'unda', 'kiko', 'ken', 'kuantu', 'tin', 'ta'];
    for (const r of responses) {
      const toks = tokenize(`${r.prompt} ${r.reply}`).map((t) => t.toLowerCase());
      for (const g of r.grammar) expect(hasMarker(toks, g), `${r.id} mist ${g}`).toBe(true);
      for (const g of tagged) if (toks.includes(g)) expect(r.grammar, `${r.id} gebruikt "${g}" maar is niet getagd`).toContain(g);
    }
  });

  it('elk reactiepaar komt in een les voor en lessen verwijzen naar bestaande paren', () => {
    const used = new Set(lessons.flatMap((l) => l.responses ?? []));
    for (const id of used) expect(responseById[id], id).toBeTruthy();
    expect(responses.filter((r) => !used.has(r.id)).map((r) => r.id)).toEqual([]);
  });

  it('gesprekken hebben beurten voor "Jij" en een andere spreker', () => {
    for (const c of conversations) {
      expect(c.lines.some((l) => l.speaker === 'Jij'), c.id).toBe(true);
      expect(c.lines.some((l) => l.speaker !== 'Jij'), c.id).toBe(true);
    }
  });

  it('lessen verwijzen naar bestaande items', () => {
    for (const l of lessons) {
      for (const w of l.words) expect(wordById[w], `${l.id}: ${w}`).toBeTruthy();
      for (const s of l.sentences) expect(sentenceById[s], `${l.id}: ${s}`).toBeTruthy();
      if (l.conversation) expect(conversationById[l.conversation]).toBeTruthy();
    }
  });

  it('elk woord komt in minstens één les voor', () => {
    const inLessons = new Set(lessons.flatMap((l) => l.words));
    const missing = words.filter((w) => !inLessons.has(w.id)).map((w) => w.id);
    expect(missing).toEqual([]);
  });

  it('lessen introduceren grammatica vóór gebruik', () => {
    const known = new Set<GrammarId>();
    for (const l of lessons) {
      l.grammar.forEach((g) => known.add(g));
      for (const g of (l.responses ?? []).flatMap((id) => responseById[id].grammar)) {
        expect(known.has(g), `${l.id} gebruikt "${g}" in een reactie vóór introductie`).toBe(true);
      }
      for (const sid of l.sentences) {
        for (const g of sentenceById[sid].grammar) {
          expect(known.has(g), `${l.id} gebruikt "${g}" in ${sid} vóór introductie`).toBe(true);
        }
      }
    }
    for (const g of REQUIRED_GRAMMAR) expect(known.has(g), `grammatica ${g} wordt nergens geïntroduceerd`).toBe(true);
  });

  it('zinnen bouwen kan altijd opgelost worden', () => {
    for (const s of sentences) {
      const q = buildFromSentence(s);
      const pool = [...q.tokens];
      for (const t of q.answer.split(' ')) {
        const i = pool.indexOf(t);
        expect(i, `${s.id}: token ${t}`).toBeGreaterThanOrEqual(0);
        pool.splice(i, 1);
      }
    }
  });

  it('lessessies zijn niet leeg', () => {
    for (const l of lessons) expect(lessonSession(l).length).toBeGreaterThan(4);
  });
});
