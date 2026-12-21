import { describe, expect, it } from 'vitest';
import { checkAnswer } from '../src/lib/answer';
import { applyAnswer, priority, pickByPriority } from '../src/lib/srs';
import { addXp, currentStreak, defaultProgress, recordAnswer, sanitize } from '../src/state/progress';
import { candidateItems, practiceSession, itemAllowed } from '../src/lib/questions';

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
