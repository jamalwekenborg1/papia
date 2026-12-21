import { sentences, words, type Sentence, type Word } from '../data';
import { tokenize } from './questions';

/** Eenvoudige, stabiele hash van een string. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Woord van de dag: elke dag een ander woord, voor iedereen hetzelfde. */
export function wordOfTheDay(day: string): { word: Word; example?: Sentence } {
  const pool = words.filter((w) => !w.review && !w.pap.includes('?'));
  const word = pool[hash(day) % pool.length];
  const key = word.pap.toLowerCase();
  const example = sentences.find((s) => {
    const toks = tokenize(s.pap).map((t) => t.toLowerCase());
    return key.includes(' ') ? s.pap.toLowerCase().includes(key) : toks.includes(key);
  });
  return { word, example };
}
