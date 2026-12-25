# Papia – databank: lessen en audio toevoegen

Alle leerinhoud staat in **`src/data/`**. Elk bestand is gewone TypeScript met
korte hulpfuncties, zodat je regels kunt kopiëren en aanpassen. Na het wijzigen:
`npm test` (controleert de databank) en `npm run build`.

| Bestand | Inhoud |
|---|---|
| `words.ts` | Woorden / flitskaarten |
| `sentences.ts` | Zinnen voor meerkeuze, zinnen bouwen en vertalen |
| `grammar.ts` | Grammatica-uitleg, ezelsbruggetjes en invulvragen |
| `conversations.ts` | Praktische gesprekken |
| `responses.ts` | Reactieparen: wat iemand zegt → wat jij terugzegt |
| `lessons.ts` | Dagelijkse lessen (volgorde = leerroute) |
| `audio.ts` | Losse audiotracks (luisteroefeningen) |
| `categories.ts` | De 8 categorieën |
| `types.ts` | Beschrijving van alle velden |

## Woord toevoegen (`words.ts`)

```ts
w('palu', 'palu', 'boom', 'vakantie'),
w('kunuku', 'kunuku', 'platteland / buitengebied', 'vakantie', { audio: 'audio/woorden/kunuku.mp3' }),
w('twijfel', 'woord', 'betekenis', 'eten', { review: true, note: 'Spelling controleren' }),
```

Het id krijgt automatisch het voorvoegsel `w-`. Voeg het woord ook toe aan een les
in `lessons.ts` (de test controleert dat elk woord in een les zit).

## Zin toevoegen (`sentences.ts`)

```ts
s('e17', 'Mi ke un djus di fruta.', 'Ik wil een vruchtensap.', 'eten', ['ke'], {
  altNl: ['Ik wil graag een vruchtensap.'],   // extra goede Nederlandse antwoorden
  alt: ['...'],                                // extra goede Papiamentse antwoorden
  audio: 'audio/zinnen/e17.mp3'
}),
```

Het vierde argument is de lijst met **grammatica** die in de zin voorkomt
(zie `GrammarId` in `types.ts`, bijv. `ta, a, lo, ke, mester, por, no, tin, pasobra, pero, i,
unda, kiko, ken, kuantu, pronomen, lidwoord, nan, bezit, tabata, kon, kaba, sa, tinku, ku, pa, na,
di, mas, gebiedend, volgorde, vraagzin, bijvnw, aanwijzend, tijdwoord, kuzin, si, ora, nada, tambe`). Elk onderwerp heeft `markers`: woorden die in een getagde zin moeten staan
(`-nan` = achtervoegsel; leeg = geen controle).
Dit is belangrijk: de **herhalingsmodus** toont alleen zinnen waarvan alle
grammatica al geleerd is. De test waarschuwt als je een tag vergeet.

Uit elke zin maakt de app automatisch 4 herhalingsvragen (meerkeuze, zinnen
bouwen en vertalen in beide richtingen).

## Les toevoegen (`lessons.ts`)

```ts
L('24', 'Op de markt', 'winkelen', [],          // [] = geen nieuwe grammatica
  ['tienda', 'kumpra'],                          // woord-ids zonder "w-"
  ['w1', 'w5'],                                  // zin-ids zonder "s-"
  'Korte beschrijving.', 'c-markt',              // optioneel gesprek
  ['16', '18']),                                 // optioneel: reactieparen zonder "rp-"
```

Regel (automatisch getest): een les mag alleen zinnen gebruiken met grammatica
die in deze of een eerdere les is geïntroduceerd.

## Reactiepaar toevoegen (`responses.ts`)

Voor de oefening **Wat antwoord je?** (en het omgekeerde: welke vraag hoort bij dit antwoord).

```ts
r('41', 'Bo ta bin?', 'Kom je?', 'Si, mi ta bin.', 'Ja, ik kom.', 'dagelijks', ['ta']),
r('42', 'Kon ta?', 'Hoe is het?', 'Masha bon!', 'Heel goed!', 'kennismaken', ['ta'], { group: 'hoe' }),
```

- De grammatica-lijst geldt voor vraag + antwoord samen.
- `group`: antwoorden die onderling uitwisselbaar zijn (bijv. alle antwoorden op
  "hoe gaat het?") krijgen dezelfde groep, zodat een ander goed antwoord nooit als
  "fout" afleider verschijnt.
- Koppel het paar aan een les via het laatste argument van `L(...)`: `['41', '42']`.

## Gesprek toevoegen (`conversations.ts`)

```ts
{
  id: 'c-bakker', title: 'Bij de bakker', situation: 'Je koopt brood.',
  category: 'winkelen', emoji: '🥖',
  audio: 'audio/gesprekken/bakker.mp3',          // optioneel: hele gesprek
  lines: [
    l('Jij', 'Bon dia. Mi ke pan, por fabor.', 'Goedemorgen. Ik wil brood, alstublieft.', { audio: 'audio/gesprekken/bakker-1.mp3' }),
    l('Verkoper', 'Bon dia! ...', '...', { review: true })
  ]
}
```

De spreker **`Jij`** is de leerling: die zinnen worden verborgen in de oefenmodus,
en bij **Speel het gesprek** kies je op die beurten zelf wat je zegt.

## Audio (MP3) toevoegen

1. Zet het bestand in `public/audio/…`, bijvoorbeeld `public/audio/woorden/awa.mp3`.
2. Koppel het in de databank **zonder** `public/`: `audio: 'audio/woorden/awa.mp3'`.
   Dit kan bij woorden, zinnen, gespreksregels, hele gesprekken en grammatica-voorbeelden.
3. Losse tracks (zonder woord/zin) zet je in `audio.ts`.
4. `npm run build` – alle MP3's in `public/audio` worden automatisch in de
   offline-cache gezet (max. 15 MB per bestand).

Aanbevolen: mono, 64–96 kbps, korte bestanden per woord/zin.
Een luidsprekerknop verschijnt automatisch zodra er audio gekoppeld is.

## Twijfelachtige vertalingen

Zet `review: true` (en eventueel `note: '…'`) bij alles wat nog niet door een
moedertaalspreker (Curaçao) is gecontroleerd. In de app krijgt het een oranje
**⚠ controle**-label en staat het op de pagina *Meer → Ter controle*, waar je de
lijst kunt kopiëren. Na controle: verwijder `review: true`.

## Grammatica toevoegen (`grammar.ts`)

- **Onderwerp:** voeg een object toe aan `grammarTopics` met `id`, `title`, `group`
  (`zinnen | tijden | modaal | vragen | verbinden | voorzetsels | zinsbouw`), `markers`, `meaning`,
  `explanation`, `mnemonic` (ezelsbruggetje), `examples` en optioneel `tip`.
  Voeg de id ook toe aan `GrammarId` in `types.ts` en introduceer het in een les.
- **Invulvraag:** `q('id', 'grammatica', 'Zin met ___', 'NL hint', [opties], 'antwoord', 'uitleg')`.
- **Goed of fout?:** `j('id', 'grammatica', 'zin', 'bedoelde betekenis', true/false, 'uitleg', 'verbetering')`.
  Een foute zin moet altijd een verbetering hebben (wordt getest).
- **Zin ombouwen:** `t('id', 'grammatica', 'opdracht', 'startzin', ['goede antwoorden'], 'betekenis')`.
- **Zin met blokken:** `b('id', 'NL', [grammatica], [P('Mi', 'wie'), P('ta', 'tijd'), P('kome', 'doet'), P('piská', 'wat')])`.
  Rollen: `vraag, wanneer, wie, niet, tijd, doet, wat, hoe, metwie, waar, verbind` (kleuren in `slotInfo`).
  De bouwstappen op de Zinsbouw-pagina staan in `buildSteps`.
- **Groeps-ezelsbruggetje:** voeg een item toe aan `groupMnemonics` (titel, hook, uitleg, rijen, voorbeeld).

Elk onderwerp heeft minimaal 3 invulvragen nodig (automatisch getest).
