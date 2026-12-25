/**
 * Papia databank – types.
 *
 * Alle leerinhoud staat in src/data/. Zie DATABANK.md voor uitleg over
 * het toevoegen van woorden, zinnen, grammatica, gesprekken, lessen en audio.
 */

export type CategoryId =
  | 'kennismaken'
  | 'eten'
  | 'restaurant'
  | 'dagelijks'
  | 'voetbal'
  | 'winkelen'
  | 'vakantie'
  | 'tijd';

export type GrammarId =
  | 'ta' | 'a' | 'lo' | 'ke' | 'mester' | 'por' | 'no' | 'tin'
  | 'pasobra' | 'pero' | 'i' | 'unda' | 'kiko' | 'ken' | 'kuantu'
  // uitbreiding
  | 'pronomen' | 'bezit' | 'lidwoord' | 'nan' | 'tabata' | 'sa' | 'kaba'
  | 'tinku' | 'kon' | 'ku' | 'pa' | 'na' | 'di' | 'mas' | 'gebiedend'
  // zinsbouw
  | 'volgorde' | 'vraagzin' | 'bijvnw' | 'aanwijzend' | 'tijdwoord' | 'kuzin' | 'si' | 'ora' | 'nada' | 'tambe';

export type GrammarGroup = 'zinnen' | 'tijden' | 'modaal' | 'vragen' | 'verbinden' | 'voorzetsels' | 'zinsbouw';

/** Rol van een blok in de zin (bouwtekening). */
export type SlotRole = 'vraag' | 'wanneer' | 'wie' | 'niet' | 'tijd' | 'doet' | 'wat' | 'hoe' | 'metwie' | 'waar' | 'verbind';

/** Zin opgedeeld in blokken met hun rol – voor "Bouw de zin met blokken". */
export interface BlockSentence extends Checkable {
  id: string;
  nl: string;
  grammar: GrammarId[];
  parts: { text: string; role: SlotRole }[];
}

/** Gemeenschappelijke velden voor alles wat een vertaling bevat. */
export interface Checkable {
  /**
   * true = vertaling of spelling is niet 100% bevestigd en moet door een
   * moedertaalspreker (Curaçao) gecontroleerd worden. Wordt in de app
   * gemarkeerd met een oranje "controle"-label.
   */
  review?: boolean;
  /** Toelichting, bijv. waarom iets gecontroleerd moet worden. */
  note?: string;
  /** Pad naar MP3 in /public, bijv. "audio/woorden/awa.mp3". */
  audio?: string;
}

/** Woord / flitskaart. */
export interface Word extends Checkable {
  id: string;
  pap: string;
  nl: string;
  category: CategoryId;
  /** Extra geaccepteerde Papiamentse schrijfwijzen. */
  alt?: string[];
}

/** Voorbeeldzin – basis voor meerkeuze, zinnen bouwen en vertalen. */
export interface Sentence extends Checkable {
  id: string;
  pap: string;
  nl: string;
  category: CategoryId;
  /** Grammatica die in deze zin voorkomt (voor herhalingsmodus). */
  grammar: GrammarId[];
  /** Extra goede Papiamentse vertalingen. */
  alt?: string[];
  /** Extra goede Nederlandse vertalingen. */
  altNl?: string[];
}

/** Losse grammatica-meerkeuzevraag (invulvraag). */
export interface GrammarQuestion extends Checkable {
  id: string;
  grammar: GrammarId;
  /** Zin met ___ op de plek van het ontbrekende woord. */
  prompt: string;
  /** Nederlandse betekenis als hint. */
  hint: string;
  options: string[];
  answer: string;
  explanation: string;
}

/**
 * Reactiepaar: wat iemand tegen je zegt en een passend antwoord.
 * Basis voor de oefening "Wat antwoord je?".
 */
export interface ResponsePair extends Checkable {
  id: string;
  /** Wat de ander zegt (Papiamentu). */
  prompt: string;
  promptNl: string;
  /** Jouw passende antwoord (Papiamentu). */
  reply: string;
  replyNl: string;
  category: CategoryId;
  /** Grammatica in vraag én antwoord samen. */
  grammar: GrammarId[];
  /** Extra goede antwoorden (Papiamentu) voor de vertaaloefening. */
  alt?: string[];
  /**
   * Paren in dezelfde groep zijn onderling uitwisselbaar (bv. alle manieren
   * om "hoe gaat het?" te beantwoorden). Ze worden nooit elkaars afleider.
   */
  group?: string;
}

export interface GrammarTopic {
  id: GrammarId;
  title: string;
  group: GrammarGroup;
  /**
   * Woorden die in een zin moeten staan als die met deze grammatica getagd is
   * (voor de automatische controle). Leeg = geen controle (bijv. zinsbouw).
   */
  markers: string[];
  meaning: string;
  explanation: string;
  /** Ezelsbruggetje. */
  mnemonic: string;
  examples: { pap: string; nl: string; review?: boolean; audio?: string }[];
  tip?: string;
}

/** "Goed of fout?" – is deze zin grammaticaal juist? */
export interface GrammarJudgment extends Checkable {
  id: string;
  grammar: GrammarId;
  sentence: string;
  /** Wat de zin zou moeten betekenen. */
  nl: string;
  correct: boolean;
  /** Verbeterde zin (bij fout). */
  fix?: string;
  explanation: string;
}

/** "Zin ombouwen" – pas een zin aan volgens een opdracht. */
export interface GrammarTransform extends Checkable {
  id: string;
  grammar: GrammarId;
  instruction: string;
  from: string;
  answers: string[];
  /** Betekenis van het antwoord. */
  nl: string;
}

export interface DialogueLine extends Checkable {
  speaker: string;
  pap: string;
  nl: string;
}

export interface Conversation {
  id: string;
  title: string;
  situation: string;
  category: CategoryId;
  emoji: string;
  lines: DialogueLine[];
  /** Optioneel: één MP3 met het hele gesprek. */
  audio?: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: CategoryId;
  /** Nieuwe grammatica in deze les (leeg = alleen woordenschat). */
  grammar: GrammarId[];
  words: string[];
  sentences: string[];
  /** Optioneel gesprek dat aan het eind getoond wordt. */
  conversation?: string;
  /** Reactieparen (ids zonder "rp-") voor "Wat antwoord je?". */
  responses?: string[];
  description: string;
}

export interface Category {
  id: CategoryId;
  title: string;
  emoji: string;
  color: string;
}
