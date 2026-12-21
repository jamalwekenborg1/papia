/**
 * Vraaggenerator: zet de databank om in oefenvragen.
 */
import {
  conversations,
  grammarQuestions,
  lessons,
  responses,
  responseById,
  sentences,
  sentenceById,
  words,
  wordById,
  type CategoryId,
  type Conversation,
  type GrammarId,
  type GrammarQuestion,
  type Lesson,
  type ResponsePair,
  type Sentence,
  type Word
} from '../data';
import { tooSimilar } from './answer';
import { chunk, sample, shuffle } from './random';
import { pickByPriority, type ItemStat } from './srs';

export type Direction = 'nl-pap' | 'pap-nl';

interface Base {
  id: string;
  /** Items in de databank waar deze vraag over gaat (voor het herhalingssysteem). */
  itemIds: string[];
  review?: boolean;
  audio?: string;
}
export interface MCQuestion extends Base {
  kind: 'mc';
  title: string;
  prompt: string;
  hint?: string;
  options: string[];
  answer: string;
  explanation?: string;
}
export interface BuildQuestion extends Base {
  kind: 'build';
  prompt: string;
  answer: string;
  tokens: string[];
}
export interface TranslateQuestion extends Base {
  kind: 'translate';
  direction: Direction;
  /** Optionele situatie, bijv. wat de ander net zei. */
  context?: string;
  prompt: string;
  answers: string[];
}
export interface MatchQuestion extends Base {
  kind: 'match';
  pairs: { itemId: string; left: string; right: string }[];
}
export interface OrderQuestion extends Base {
  kind: 'order';
  title: string;
  situation?: string;
  /** Regels in de juiste volgorde. */
  lines: { speaker: string; pap: string; nl: string }[];
}
export type Question = MCQuestion | BuildQuestion | TranslateQuestion | MatchQuestion | OrderQuestion;
export type QuestionKind = Question['kind'];

const PROPER = new Set(['Kòrsou', 'Hulanda', 'Hulandes', 'Anna', 'Marco', 'Papiamentu', 'Amsterdam', 'Punda']);

/** Grammatica die een item gebruikt. */
export function itemGrammar(itemId: string): GrammarId[] {
  if (itemId.startsWith('s-')) return sentenceById[itemId]?.grammar ?? [];
  if (itemId.startsWith('rp-')) return responseById[itemId]?.grammar ?? [];
  if (itemId.startsWith('g-')) {
    const g = grammarQuestions.find((q) => q.id === itemId);
    return g ? [g.grammar] : [];
  }
  return [];
}

export function itemAllowed(itemId: string, learned: ReadonlySet<GrammarId>): boolean {
  return itemGrammar(itemId).every((g) => learned.has(g));
}

export function itemCategory(itemId: string): CategoryId | undefined {
  return sentenceById[itemId]?.category ?? wordById[itemId]?.category ?? responseById[itemId]?.category;
}

/** Splits een zin in klikbare woorden (zonder leestekens). */
export function tokenize(pap: string): string[] {
  const toks = pap
    .replace(/[.,!?¿¡]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (toks.length && !PROPER.has(toks[0])) toks[0] = toks[0].toLowerCase();
  return toks;
}

function distractorPool<T extends { id: string; category: CategoryId }>(item: T, pool: T[]): T[] {
  const same = pool.filter((x) => x.id !== item.id && x.category === item.category);
  const other = pool.filter((x) => x.id !== item.id && x.category !== item.category);
  return [...shuffle(same), ...shuffle(other)];
}

function pickOptions(correct: string, candidates: string[], n = 3): string[] {
  const seen = new Set([correct.toLowerCase()]);
  const out: string[] = [];
  for (const c of candidates) {
    const k = c.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(c);
    if (out.length === n) break;
  }
  return shuffle([correct, ...out]);
}

// ── Generators ────────────────────────────────────────────

export function mcFromWord(w: Word, dir: Direction): MCQuestion {
  const pool = distractorPool(w, words);
  const correct = dir === 'nl-pap' ? w.pap : w.nl;
  return {
    kind: 'mc',
    id: `mc-${dir}-${w.id}`,
    itemIds: [w.id],
    title: dir === 'nl-pap' ? 'Hoe zeg je dit in het Papiamentu?' : 'Wat betekent dit?',
    prompt: dir === 'nl-pap' ? w.nl : w.pap,
    options: pickOptions(correct, pool.map((x) => (dir === 'nl-pap' ? x.pap : x.nl))),
    answer: correct,
    review: w.review,
    audio: dir === 'pap-nl' ? w.audio : undefined
  };
}

export function mcFromSentence(s: Sentence, dir: Direction): MCQuestion {
  const pool = distractorPool(s, sentences);
  const correct = dir === 'nl-pap' ? s.pap : s.nl;
  return {
    kind: 'mc',
    id: `mc-${dir}-${s.id}`,
    itemIds: [s.id],
    title: dir === 'nl-pap' ? 'Kies de juiste vertaling' : 'Wat betekent deze zin?',
    prompt: dir === 'nl-pap' ? s.nl : s.pap,
    options: pickOptions(correct, pool.map((x) => (dir === 'nl-pap' ? x.pap : x.nl))),
    answer: correct,
    review: s.review,
    audio: dir === 'pap-nl' ? s.audio : undefined
  };
}

export function mcFromGrammar(g: GrammarQuestion): MCQuestion {
  return {
    kind: 'mc',
    id: `mc-${g.id}`,
    itemIds: [g.id],
    title: 'Vul het ontbrekende woord in',
    prompt: g.prompt,
    hint: g.hint,
    options: shuffle(g.options),
    answer: g.answer,
    explanation: g.explanation,
    review: g.review
  };
}

export function buildFromSentence(s: Sentence, extraDistractors = 2): BuildQuestion {
  const tokens = tokenize(s.pap);
  const own = new Set(tokens.map((t) => t.toLowerCase()));
  const extra: string[] = [];
  for (const other of shuffle(sentences.filter((x) => x.category === s.category && x.id !== s.id))) {
    for (const t of tokenize(other.pap)) {
      if (!own.has(t.toLowerCase()) && !extra.includes(t)) {
        extra.push(t);
        break;
      }
    }
    if (extra.length >= extraDistractors) break;
  }
  return {
    kind: 'build',
    id: `build-${s.id}`,
    itemIds: [s.id],
    prompt: s.nl,
    answer: tokens.join(' '),
    tokens: shuffle([...tokens, ...extra]),
    review: s.review,
    audio: s.audio
  };
}

export function translateFromSentence(s: Sentence, dir: Direction): TranslateQuestion {
  return {
    kind: 'translate',
    id: `tr-${dir}-${s.id}`,
    itemIds: [s.id],
    direction: dir,
    prompt: dir === 'nl-pap' ? s.nl : s.pap,
    answers: dir === 'nl-pap' ? [s.pap, ...(s.alt ?? [])] : [s.nl, ...(s.altNl ?? [])],
    review: s.review,
    audio: dir === 'pap-nl' ? s.audio : undefined
  };
}

/** Mag x als afleider dienen voor r? Niet als het (bijna) hetzelfde antwoord is. */
function fairDistractor(r: ResponsePair, x: ResponsePair): boolean {
  if (x.id === r.id) return false;
  if (r.group && x.group === r.group) return false;
  return !tooSimilar(x.reply, r.reply) && !tooSimilar(x.prompt, r.prompt);
}

/** "Wat antwoord je?" – kies de passende reactie op wat iemand zegt. */
export function mcFromResponse(r: ResponsePair): MCQuestion {
  const pool = shuffle(responses.filter((x) => fairDistractor(r, x) && !tooSimilar(x.reply, r.reply)));
  // Liever afleiders uit dezelfde categorie, zodat je echt moet nadenken.
  const ordered = [...pool.filter((x) => x.category === r.category), ...pool.filter((x) => x.category !== r.category)];
  return {
    kind: 'mc',
    id: `mc-reply-${r.id}`,
    itemIds: [r.id],
    title: 'Wat antwoord je?',
    prompt: r.prompt,
    hint: r.promptNl,
    options: pickOptions(r.reply, ordered.map((x) => x.reply)),
    answer: r.reply,
    explanation: `${r.reply} = ${r.replyNl}`,
    review: r.review,
    audio: r.audio
  };
}

/** "Wat vroeg de ander?" – kies welke vraag bij het antwoord hoort. */
export function mcFromResponseReverse(r: ResponsePair): MCQuestion {
  const pool = shuffle(responses.filter((x) => fairDistractor(r, x) && !tooSimilar(x.prompt, r.prompt)));
  return {
    kind: 'mc',
    id: `mc-ask-${r.id}`,
    itemIds: [r.id],
    title: 'Welke vraag past bij dit antwoord?',
    prompt: r.reply,
    hint: r.replyNl,
    options: pickOptions(r.prompt, pool.map((x) => x.prompt)),
    answer: r.prompt,
    explanation: `${r.prompt} = ${r.promptNl}`,
    review: r.review
  };
}

/** Zelf terugpraten: typ je antwoord in het Papiamentu. */
export function translateFromResponse(r: ResponsePair): TranslateQuestion {
  return {
    kind: 'translate',
    id: `tr-reply-${r.id}`,
    itemIds: [r.id],
    direction: 'nl-pap',
    context: `Iemand zegt: “${r.prompt}” (${r.promptNl})`,
    prompt: r.replyNl,
    answers: [r.reply, ...(r.alt ?? [])],
    review: r.review
  };
}

/** Gesprek op volgorde: een stukje van 4 regels uit een gesprek. */
export function orderFromConversation(c: Conversation, len = 4, rand = Math.random): OrderQuestion {
  const n = Math.min(len, c.lines.length);
  const start = Math.floor(rand() * (c.lines.length - n + 1));
  const lines = c.lines.slice(start, start + n).map(({ speaker, pap, nl }) => ({ speaker, pap, nl }));
  return {
    kind: 'order',
    id: `order-${c.id}-${start}`,
    itemIds: [],
    title: c.title,
    situation: c.situation,
    lines,
    review: c.lines.slice(start, start + n).some((l) => l.review)
  };
}

export function matchFromWords(ws: Word[]): MatchQuestion {
  return {
    kind: 'match',
    id: `match-${ws.map((w) => w.id).join('+')}`,
    itemIds: ws.map((w) => w.id),
    pairs: ws.map((w) => ({ itemId: w.id, left: w.pap, right: w.nl }))
  };
}

/** Alle vaste herhalingsvragen in de databank (telt voor het minimum van 150). */
export function questionBank(): Question[] {
  const out: Question[] = [];
  for (const g of grammarQuestions) out.push(mcFromGrammar(g));
  for (const s of sentences) {
    out.push(mcFromSentence(s, 'nl-pap'));
    out.push(buildFromSentence(s));
    out.push(translateFromSentence(s, 'nl-pap'));
    out.push(translateFromSentence(s, 'pap-nl'));
  }
  for (const w of words) out.push(mcFromWord(w, 'nl-pap'));
  for (const r of responses) {
    out.push(mcFromResponse(r));
    out.push(mcFromResponseReverse(r));
    out.push(translateFromResponse(r));
  }
  return out;
}

/** Eén vraag voor een item, met afwisselende vorm. */
export function questionForItem(itemId: string, kinds: QuestionKind[] = ['mc', 'build', 'translate'], rand = Math.random): Question | null {
  if (itemId.startsWith('g-')) {
    const g = grammarQuestions.find((x) => x.id === itemId);
    return g ? mcFromGrammar(g) : null;
  }
  if (itemId.startsWith('rp-')) {
    const r = responseById[itemId];
    if (!r) return null;
    const x = rand();
    if (kinds.includes('translate') && x < 0.25) return translateFromResponse(r);
    if (x < 0.4) return mcFromResponseReverse(r);
    return mcFromResponse(r);
  }
  if (itemId.startsWith('w-')) {
    const w = wordById[itemId];
    if (!w) return null;
    return mcFromWord(w, rand() < 0.5 ? 'nl-pap' : 'pap-nl');
  }
  const s = sentenceById[itemId];
  if (!s) return null;
  const allowed = kinds.filter((k) => k !== 'match');
  const kind = allowed[Math.floor(rand() * allowed.length)] ?? 'mc';
  if (kind === 'build') return buildFromSentence(s);
  if (kind === 'translate') return translateFromSentence(s, rand() < 0.6 ? 'nl-pap' : 'pap-nl');
  return mcFromSentence(s, rand() < 0.6 ? 'nl-pap' : 'pap-nl');
}

// ── Sessies ───────────────────────────────────────────────

/** Les: nieuwe woorden → verbinden → grammatica → zinnen. */
export function lessonSession(lesson: Lesson): Question[] {
  const ws = lesson.words.map((id) => wordById[id]).filter(Boolean);
  const ss = lesson.sentences.map((id) => sentenceById[id]).filter(Boolean);
  const qs: Question[] = [];
  for (const w of sample(ws, 4)) qs.push(mcFromWord(w, 'pap-nl'));
  for (const group of chunk(shuffle(ws), 5)) if (group.length >= 3) qs.push(matchFromWords(group));
  for (const g of lesson.grammar) {
    for (const gq of sample(grammarQuestions.filter((x) => x.grammar === g), 2)) qs.push(mcFromGrammar(gq));
  }
  ss.forEach((s, i) => {
    const m = i % 3;
    if (m === 0) qs.push(mcFromSentence(s, 'nl-pap'));
    else if (m === 1) qs.push(buildFromSentence(s));
    else qs.push(translateFromSentence(s, 'nl-pap'));
  });
  const rs = (lesson.responses ?? []).map((id) => responseById[id]).filter(Boolean);
  const replyQs: Question[] = rs.map((r, i) => (i % 3 === 2 ? translateFromResponse(r) : mcFromResponse(r)));
  for (const w of sample(ws, 2)) qs.push(mcFromWord(w, 'nl-pap'));
  if (!replyQs.length) return qs.slice(0, 18);
  // Lessen met gespreksbasis: reageren krijgt een vaste plek in de les.
  return [...qs.slice(0, 14), ...replyQs.slice(0, 6)];
}

export interface PracticeOptions {
  /** 'reply' = alleen "Wat antwoord je?" (reactieparen). */
  kind: QuestionKind | 'mix' | 'reply';
  category?: CategoryId | 'alle';
  /** Alleen grammatica die al geleerd is. */
  learned?: ReadonlySet<GrammarId>;
  stats: Record<string, ItemStat>;
  count?: number;
  /** Beperk tot items die al eerder gezien zijn. */
  onlySeen?: boolean;
  /** Extra item-ids die meetellen als 'gezien' (bijv. uit voltooide lessen). */
  knownIds?: ReadonlySet<string>;
}

export function candidateItems(opts: PracticeOptions): string[] {
  const cat = opts.category && opts.category !== 'alle' ? opts.category : undefined;
  let ids: string[] = [];
  const resp = responses.filter((r) => !cat || r.category === cat).map((r) => r.id);
  if (opts.kind === 'order') {
    ids = [];
  } else if (opts.kind === 'reply') {
    ids = resp;
  } else if (opts.kind === 'match') {
    ids = words.filter((w) => !cat || w.category === cat).map((w) => w.id);
  } else if (opts.kind === 'build' || opts.kind === 'translate') {
    ids = sentences.filter((s) => !cat || s.category === cat).map((s) => s.id);
  } else {
    ids = [
      ...sentences.filter((s) => !cat || s.category === cat).map((s) => s.id),
      ...words.filter((w) => !cat || w.category === cat).map((w) => w.id),
      ...resp,
      ...(cat ? [] : grammarQuestions.map((g) => g.id))
    ];
  }
  if (opts.learned) ids = ids.filter((id) => itemAllowed(id, opts.learned!));
  if (opts.onlySeen) ids = ids.filter((id) => opts.stats[id] || opts.knownIds?.has(id));
  return ids;
}

export function practiceSession(opts: PracticeOptions, rand = Math.random): Question[] {
  const n = opts.count ?? 10;
  if (opts.kind === 'order') {
    const cat = opts.category && opts.category !== 'alle' ? opts.category : undefined;
    const pool = conversations.filter((c) => !cat || c.category === cat);
    return sample(pool, Math.min(5, pool.length), rand).map((c) => orderFromConversation(c, 4, rand));
  }
  const ids = candidateItems(opts);
  if (!ids.length) return [];
  if (opts.kind === 'match') {
    const picked = pickByPriority(ids, opts.stats, Math.min(ids.length, 20), Date.now(), rand);
    return chunk(picked, 5)
      .filter((g) => g.length >= 3)
      .map((g) => matchFromWords(g.map((id) => wordById[id])));
  }
  const picked = pickByPriority(ids, opts.stats, Math.min(ids.length, n), Date.now(), rand);
  const kinds: QuestionKind[] =
    opts.kind === 'mix' || opts.kind === 'reply' ? ['mc', 'build', 'translate'] : [opts.kind];
  const qs = picked.map((id) => questionForItem(id, kinds, rand)).filter((q): q is Question => !!q);
  if (opts.kind === 'mix') {
    const wordIds = picked.filter((id) => id.startsWith('w-'));
    if (wordIds.length >= 3) qs.splice(Math.floor(qs.length / 2), 0, matchFromWords(wordIds.slice(0, 5).map((id) => wordById[id])));
    if (!opts.onlySeen) qs.push(orderFromConversation(conversations[Math.floor(rand() * conversations.length)], 4, rand));
  }
  return qs;
}

/** Item-ids uit voltooide lessen. */
export function lessonItemIds(lessonIds: string[]): Set<string> {
  const set = new Set<string>();
  for (const l of lessons) {
    if (!lessonIds.includes(l.id)) continue;
    l.words.forEach((x) => set.add(x));
    l.sentences.forEach((x) => set.add(x));
    (l.responses ?? []).forEach((x) => set.add(x));
    grammarQuestions.filter((g) => l.grammar.includes(g.grammar)).forEach((g) => set.add(g.id));
  }
  return set;
}
