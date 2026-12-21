/** Antwoorden vergelijken – vergevingsgezind voor hoofdletters, leestekens en accenten. */

export function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function normalize(s: string, keepAccents = true): string {
  let t = s.toLowerCase().replace(/[’']/g, "'");
  t = t.replace(/[.,!?¿¡;:"()…]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!keepAccents) t = stripAccents(t);
  return t;
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export type MatchResult = 'exact' | 'accents' | 'typo' | 'wrong';

/** Vergelijk een ingevoerd antwoord met alle goede antwoorden. */
export function checkAnswer(input: string, answers: string[]): { result: MatchResult; best: string } {
  const inp = normalize(input);
  if (!inp) return { result: 'wrong', best: answers[0] };
  for (const a of answers) if (normalize(a) === inp) return { result: 'exact', best: a };
  const inpNo = normalize(input, false);
  for (const a of answers) if (normalize(a, false) === inpNo) return { result: 'accents', best: a };
  for (const a of answers) {
    const target = normalize(a, false);
    const allowed = target.length >= 12 ? 2 : target.length >= 5 ? 1 : 0;
    if (allowed && levenshtein(inpNo, target) <= allowed) return { result: 'typo', best: a };
  }
  return { result: 'wrong', best: answers[0] };
}

export const isCorrect = (r: MatchResult) => r !== 'wrong';

/**
 * Lijken twee zinnen zó op elkaar dat ze geen eerlijke afleider zijn?
 * (zelfde zin zonder leestekens, of grote woordoverlap)
 */
export function tooSimilar(a: string, b: string, threshold = 0.5): boolean {
  const na = normalize(a, false);
  const nb = normalize(b, false);
  if (na === nb) return true;
  const ta = new Set(na.split(' '));
  const tb = new Set(nb.split(' '));
  const inter = [...ta].filter((x) => tb.has(x)).length;
  const union = new Set([...ta, ...tb]).size;
  return union > 0 && inter / union >= threshold;
}
