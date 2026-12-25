import { describe, expect, it } from 'vitest';
import { checkAnswer } from '../src/lib/answer';
import { applyAnswer, priority, pickByPriority } from '../src/lib/srs';
import { addXp, currentStreak, defaultProgress, recordAnswer, sanitize } from '../src/state/progress';
import { candidateItems, practiceSession, itemAllowed, itemGrammar, blocksFromSentence, transformFromGrammar, mnemonicQuiz, lessonSession, grammarTopicQuiz } from '../src/lib/questions';
import { blockSentences, grammarTransforms, lessonById, type GrammarId } from '../src/data';
import { normalize } from '../src/lib/answer';

describe('antwoordcontrole', () => {
  it('negeert hoofdletters en leestekens', () => expect(checkAnswer('mi ta kome', ['Mi ta kome.']).result).toBe('exact'));
  it('herkent ontbrekende accenten', () => expect(checkAnswer('Mi no ta kompronde', ['Mi no ta komprondé.']).result).toBe('accents'));
  it('accepteert een kleine typfout', () => expect(checkAnswer('Mi tin hamberr', ['Mi tin hamber.']).result).toBe('typo'));
  it('keurt fout antwoord af', () => expect(checkAnswer('Mi ke awa', ['Mi tin set.']).result).toBe('wrong'));
  it('leeg is fout', () => expect(checkAnswer('  ', ['x']).result).toBe('wrong'));
});

describe('herhalingssysteem', () => {
  it('fout antwoord krijgt hogere prioriteit dan goed', () => {
    const now = Date.now();
    const good = applyAnswer(undefined, true, now);
    const bad = applyAnswer(undefined, false, now);
    expect(priority(bad, now + 11 * 60 * 1000)).toBeGreaterThan(priority(good, now + 11 * 60 * 1000));
  });
  it('kiest vaak-fout items eerst', () => {
    const now = Date.now();
    let bad = applyAnswer(undefined, false, now - 3600_000);
    bad = applyAnswer(bad, false, now - 3600_000);
    const stats = { a: applyAnswer(undefined, true, now), b: bad, c: applyAnswer(undefined, true, now) };
    expect(pickByPriority(['a', 'b', 'c'], stats, 1, now, () => 0)).toEqual(['b']);
  });
});

describe('voortgang', () => {
  it('streak loopt op bij opeenvolgende dagen en reset na gat', () => {
    let p = defaultProgress();
    p = addXp(p, 10, '2026-01-01');
    p = addXp(p, 10, '2026-01-02');
    expect(p.streak).toBe(2);
    p = addXp(p, 10, '2026-01-02');
    expect(p.streak).toBe(2);
    expect(currentStreak(p, '2026-01-03')).toBe(2);
    expect(currentStreak(p, '2026-01-05')).toBe(0);
    p = addXp(p, 10, '2026-01-05');
    expect(p.streak).toBe(1);
    expect(p.bestStreak).toBe(2);
    expect(p.xp).toBe(40);
  });
  it('registreert antwoorden', () => {
    const p = recordAnswer(defaultProgress(), ['w-awa'], false);
    expect(p.items['w-awa'].wrong).toBe(1);
    expect(p.totals.answered).toBe(1);
  });
  it('sanitize herstelt kapotte data', () => {
    expect(sanitize(null).xp).toBe(0);
    expect(sanitize({ xp: 5, items: null }).items).toEqual({});
  });
});

describe('herhalingsmodus', () => {
  it('bevat geen ongeleerde grammatica', () => {
    const learned = new Set(['ta'] as const);
    const ids = candidateItems({ kind: 'mix', stats: {}, learned });
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(itemAllowed(id, learned)).toBe(true);
    expect(ids).not.toContain('s-e7'); // gebruikt "a"
  });
  it('maakt sessies van elk type', () => {
    for (const kind of ['mc', 'build', 'translate', 'match', 'mix', 'reply'] as const) {
      expect(practiceSession({ kind, stats: {} }).length).toBeGreaterThan(0);
    }
  });
});

describe('wat antwoord je?', () => {
  it('juiste antwoord staat tussen de opties en opties zijn uniek', async () => {
    const { responses } = await import('../src/data');
    const { mcFromResponse, mcFromResponseReverse } = await import('../src/lib/questions');
    for (const r of responses) {
      for (const q of [mcFromResponse(r), mcFromResponseReverse(r)]) {
        expect(q.options).toContain(q.answer);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        const { tooSimilar } = await import('../src/lib/answer');
        for (const o of q.options) if (o !== q.answer) expect(tooSimilar(o, q.answer), `${r.id}: "${o}" ~ "${q.answer}"`).toBe(false);
      }
    }
  });
});

describe('gesprek op volgorde', () => {
  it('maakt geldige volgorde-vragen uit elk gesprek', async () => {
    const { conversations } = await import('../src/data');
    const { orderFromConversation, practiceSession } = await import('../src/lib/questions');
    for (const c of conversations) {
      const q = orderFromConversation(c, 4);
      expect(q.lines.length).toBe(Math.min(4, c.lines.length));
      const start = c.lines.findIndex((l) => l.pap === q.lines[0].pap);
      expect(c.lines.slice(start, start + q.lines.length).map((l) => l.pap)).toEqual(q.lines.map((l) => l.pap));
    }
    expect(practiceSession({ kind: 'order', stats: {} }).every((q) => q.kind === 'order')).toBe(true);
  });
});

describe('woord van de dag en badges', () => {
  it('woord van de dag is stabiel per dag en wisselt', async () => {
    const { wordOfTheDay } = await import('../src/lib/daily');
    expect(wordOfTheDay('2026-01-01').word.id).toBe(wordOfTheDay('2026-01-01').word.id);
    const ids = new Set(Array.from({ length: 20 }, (_, i) => wordOfTheDay(`2026-02-${String(i + 1).padStart(2, '0')}`).word.id));
    expect(ids.size).toBeGreaterThan(10);
  });
  it('badges worden ontgrendeld', async () => {
    const { computeBadges } = await import('../src/lib/badges');
    const p = defaultProgress();
    expect(computeBadges(p, 0).some((b) => b.unlocked)).toBe(false);
    const p2 = { ...p, xp: 150, completedLessons: { 'l-01': { completedAt: '2026-01-01', bestScore: 90, times: 1 } } };
    const unlocked = computeBadges(p2, 0).filter((b) => b.unlocked).map((b) => b.id);
    expect(unlocked).toEqual(expect.arrayContaining(['les1', 'xp100']));
  });
});

describe('grammatica-training', () => {
  it('grammatica-modus geeft invul-, goed/fout- en ombouwvragen', () => {
    const qs = practiceSession({ kind: 'grammar', stats: {}, count: 40 });
    expect(qs.length).toBe(40);
    expect(qs.every((q) => q.itemIds.every((id) => /^g[jt]?-/.test(id)))).toBe(true);
    const kinds = new Set(qs.map((q) => q.kind));
    expect(kinds.has('mc')).toBe(true);
    expect(kinds.has('judge')).toBe(true);
  });

  it('filtert op één grammatica-onderwerp', () => {
    const qs = practiceSession({ kind: 'grammar', grammar: 'mas', stats: {}, count: 20 });
    expect(qs.length).toBeGreaterThanOrEqual(5);
    for (const q of qs) for (const id of q.itemIds) expect(itemGrammar(id)).toEqual(['mas']);
  });

  it('goed-of-fout-modus geeft alleen judge-vragen', () => {
    const qs = practiceSession({ kind: 'judge', stats: {}, count: 10 });
    expect(qs.length).toBe(10);
    expect(qs.every((q) => q.kind === 'judge')).toBe(true);
  });

  it('respecteert geleerde grammatica', () => {
    const learned = new Set<GrammarId>(['ta', 'a']);
    const qs = practiceSession({ kind: 'grammar', learned, stats: {}, count: 30 });
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) for (const id of q.itemIds) expect(itemGrammar(id).every((g) => learned.has(g))).toBe(true);
  });

  it('ombouwvraag accepteert alle goede antwoorden', () => {
    const t = grammarTransforms.find((x) => x.answers.length > 1)!;
    const q = transformFromGrammar(t);
    for (const a of t.answers) expect(checkAnswer(a, q.answers).result).toBe('exact');
    expect(q.label).toBe('Zin ombouwen');
  });

  it('ezelsbruggetjes-quiz heeft unieke opties met het juiste antwoord', () => {
    const qs = mnemonicQuiz(undefined, 30);
    expect(qs.length).toBe(30);
    for (const q of qs) {
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options.length).toBe(4);
    }
  });

  it('les met nieuwe grammatica bevat goed/fout en ombouwen', () => {
    const qs = lessonSession(lessonById['l-59']);
    expect(qs.some((q) => q.kind === 'judge')).toBe(true);
    expect(qs.some((q) => q.kind === 'translate' && q.label === 'Zin ombouwen')).toBe(true);
  });

  it('detailquiz begint met het ezelsbruggetje', () => {
    const qs = grammarTopicQuiz('ku');
    expect(qs[0].id).toBe('mnemo-ku');
    expect(qs.length).toBeGreaterThanOrEqual(5);
  });
});

describe('zinsbouw met blokken', () => {
  it('blokvraag is op te lossen met de blokken', () => {
    for (const b of blockSentences) {
      const q = blocksFromSentence(b);
      expect(q.tokens.length).toBe(b.parts.length);
      expect(normalize(b.parts.map((p) => p.text).join(' '))).toBe(normalize(q.answer));
      expect(q.blocks).toEqual(b.parts);
    }
  });
  it('oefenmodus blocks geeft alleen blokvragen', () => {
    const qs = practiceSession({ kind: 'blocks', stats: {}, count: 10 });
    expect(qs.length).toBe(10);
    expect(qs.every((q) => q.kind === 'build' && !!q.blocks)).toBe(true);
  });
  it('zinsbouw-les bevat blokvragen', () => {
    const qs = lessonSession(lessonById['l-61']);
    expect(qs.some((q) => q.kind === 'build' && !!q.blocks)).toBe(true);
  });
});
