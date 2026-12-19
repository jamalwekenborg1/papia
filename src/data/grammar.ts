import type { GrammarId, GrammarQuestion, GrammarTopic } from './types';

/**
 * GRAMMATICA – uitleg, ezelsbruggetjes en voorbeelden.
 * Volgorde = volgorde waarin de lessen de grammatica introduceren.
 */
export const grammarTopics: GrammarTopic[] = [
  {
    id: 'ta',
    title: 'ta',
    meaning: 'zijn / tegenwoordige tijd',
    explanation:
      'Ta heeft twee taken. 1) Het betekent "zijn" (is, ben, zijn): "E kuminda ta dushi" = het eten is lekker. 2) Vóór een werkwoord maakt het de tegenwoordige tijd: "Mi ta kome" = ik eet / ik ben aan het eten. Werkwoorden veranderen zelf nooit: kome blijft kome.',
    mnemonic: 'TA = "TAke now" → wat nú gebeurt of nú zo is.',
    examples: [
      { pap: 'Mi ta kome.', nl: 'Ik eet / ik ben aan het eten.' },
      { pap: 'E laman ta bunita.', nl: 'De zee is mooi.' },
      { pap: 'Mi tabata kome.', nl: 'Ik was aan het eten.' }
    ],
    tip: 'Tabata (ta + ba + ta) is de verleden-tijdsvorm: "was / was aan het".'
  },
  {
    id: 'a',
    title: 'a',
    meaning: 'verleden tijd',
    explanation:
      'Zet a vóór het werkwoord om te zeggen dat iets gebeurd is: "Mi a kome" = ik heb gegeten / ik at. Het werkwoord zelf blijft gelijk.',
    mnemonic: 'A = "Achter je" → het ligt al achter je.',
    examples: [
      { pap: 'Mi a kome galiña.', nl: 'Ik heb kip gegeten.' },
      { pap: 'Kòrsou a gana!', nl: 'Curaçao heeft gewonnen!' },
      { pap: 'Ayera mi a traha.', nl: 'Gisteren heb ik gewerkt.' }
    ]
  },
  {
    id: 'lo',
    title: 'lo',
    meaning: 'toekomende tijd (zullen)',
    explanation:
      'Lo geeft de toekomst aan. Meestal staat lo vóór het onderwerp: "Lo mi kome" = ik zal eten. Er is geen ta of a nodig.',
    mnemonic: 'LO = "LOoking ahead" → je kijkt vooruit. Of: "LOter" = later.',
    examples: [
      { pap: 'Lo mi bai mañan.', nl: 'Ik ga morgen.' },
      { pap: 'Lo nos bai sambuyá mañan.', nl: 'We gaan morgen duiken.' },
      { pap: 'Kiko lo bo hasi mañan?', nl: 'Wat ga je morgen doen?' }
    ],
    tip: 'Volgorde: lo + onderwerp + werkwoord. "Mi lo bai" komt ook voor.'
  },
  {
    id: 'ke',
    title: 'ke',
    meaning: 'willen',
    explanation:
      'Ke betekent "willen". Je zet het direct vóór wat je wilt: "Mi ke awa" (ik wil water) of vóór een werkwoord: "Mi ke kome" (ik wil eten). Er hoeft geen ta voor.',
    mnemonic: 'KE klinkt als "KEus" → je maakt een keuze, je wílt iets.',
    examples: [
      { pap: 'Mi ke un kòfi, por fabor.', nl: 'Ik wil een koffie, alsjeblieft.' },
      { pap: 'Kiko bo ke bebe?', nl: 'Wat wil je drinken?' },
      { pap: 'Mi ke kumpra esaki.', nl: 'Ik wil dit kopen.' }
    ]
  },
  {
    id: 'mester',
    title: 'mester',
    meaning: 'moeten',
    explanation:
      'Mester betekent "moeten". Zet het direct vóór het werkwoord: "Mi mester bai" = ik moet gaan.',
    mnemonic: 'MESTER lijkt op "MEESTER" → de meester zegt wat je moet doen.',
    examples: [
      { pap: 'Mi mester bai trabou.', nl: 'Ik moet naar mijn werk.' },
      { pap: 'Mi mester bebe awa.', nl: 'Ik moet water drinken.' },
      { pap: 'Mi mester kumpra pan i lechi.', nl: 'Ik moet brood en melk kopen.' }
    ]
  },
  {
    id: 'por',
    title: 'por',
    meaning: 'kunnen / mogen',
    explanation:
      'Por betekent "kunnen" of "mogen". "Mi por landa" = ik kan zwemmen. Als vraag: "Mi por...?" = mag ik...? Je kent het al uit "por fabor".',
    mnemonic: 'POR = "POwer" → je hebt de kracht, je kúnt het.',
    examples: [
      { pap: 'Bo por papia mas pokopoko?', nl: 'Kun je langzamer praten?', review: true },
      { pap: 'Mi por purba esaki?', nl: 'Mag ik dit passen?' },
      { pap: 'Mi no por bin.', nl: 'Ik kan niet komen.' }
    ]
  },
  {
    id: 'no',
    title: 'no',
    meaning: 'niet / geen / nee',
    explanation:
      'No maakt een zin ontkennend. Zet no direct ná het onderwerp en vóór ta, a, por, tin enz.: "Mi no ta kome karni" = ik eet geen vlees. Los betekent no ook gewoon "nee".',
    mnemonic: 'NO = "NOoit niet zomaar ergens" → altijd direct na de persoon.',
    examples: [
      { pap: 'Mi no sa.', nl: 'Ik weet het niet.' },
      { pap: 'Mi no tin plaka.', nl: 'Ik heb geen geld.' },
      { pap: 'E no a traha.', nl: 'Hij heeft niet gewerkt.' }
    ],
    tip: 'Nederlands "geen" is in het Papiamentu ook gewoon no.'
  },
  {
    id: 'tin',
    title: 'tin',
    meaning: 'hebben / er is, er zijn',
    explanation:
      'Tin betekent "hebben": "Mi tin un kas" = ik heb een huis. Zonder onderwerp betekent het "er is / er zijn": "Tin pan" = er is brood. Ook leeftijd, honger en dorst gaan met tin: "Mi tin hamber".',
    mnemonic: 'TIN = een TINnen blik waar iets in zit → je hebt iets, of er ís iets.',
    examples: [
      { pap: 'Mi tin hamber.', nl: 'Ik heb honger.' },
      { pap: 'Tin pan i keshi.', nl: 'Er is brood en kaas.' },
      { pap: 'Mi tin trinta aña.', nl: 'Ik ben dertig jaar.' }
    ]
  },
  {
    id: 'pasobra',
    title: 'pasobra',
    meaning: 'omdat / want',
    explanation:
      'Pasobra geeft een reden: "Mi no por bin, pasobra mi ta malu" = ik kan niet komen, want ik ben ziek. De woordvolgorde na pasobra blijft gewoon gelijk.',
    mnemonic: 'PASOBRA klinkt als "PAS Op, BRAnd!" → je roept het mét een reden: want het brandt.',
    examples: [
      { pap: 'Mi mester bebe awa, pasobra ta hasi kalor.', nl: 'Ik moet water drinken, want het is warm.' },
      { pap: 'Mi ke piská, pasobra mi no ta kome karni.', nl: 'Ik wil vis, want ik eet geen vlees.' }
    ]
  },
  {
    id: 'pero',
    title: 'pero',
    meaning: 'maar',
    explanation: 'Pero betekent "maar" en verbindt twee tegenstellingen: "Mi ke landa, pero e awa ta friu".',
    mnemonic: 'PERO ≈ "PEER, O..." → "Een peer, o ja, máár geen appel." (Ook in het Spaans is pero "maar".)',
    examples: [
      { pap: 'Mi ke aros, pero no batata.', nl: 'Ik wil rijst, maar geen aardappel.' },
      { pap: 'E wega tabata bon, pero nos a pèrdè.', nl: 'De wedstrijd was goed, maar we hebben verloren.' }
    ]
  },
  {
    id: 'i',
    title: 'i',
    meaning: 'en',
    explanation: 'I betekent simpelweg "en": "pan i keshi" = brood en kaas.',
    mnemonic: 'I = één letter, net zo kort als "en" → kleine lijm tussen woorden.',
    examples: [
      { pap: 'Mi mama i mi tata ta na kas.', nl: 'Mijn moeder en mijn vader zijn thuis.' },
      { pap: 'Nos ke dos serbes i un awa.', nl: 'Wij willen twee bier en een water.' }
    ]
  },
  {
    id: 'unda',
    title: 'unda',
    meaning: 'waar',
    explanation:
      'Unda vraagt naar een plaats. Het staat vooraan: "Unda e playa ta?" = waar is het strand? Let op: bij "zijn" komt ta vaak achteraan. "Di unda" = waarvandaan.',
    mnemonic: 'UNDA → "ONDEr de tafel?" → je zoekt wáár iets is.',
    examples: [
      { pap: 'Unda e baño ta?', nl: 'Waar is het toilet?' },
      { pap: 'Unda bo ta biba?', nl: 'Waar woon je?' },
      { pap: 'Di unda bo ta?', nl: 'Waar kom je vandaan?' }
    ]
  },
  {
    id: 'kiko',
    title: 'kiko',
    meaning: 'wat',
    explanation: 'Kiko vraagt "wat". Het staat vooraan in de vraag: "Kiko bo ta hasi?" = wat ben je aan het doen?',
    mnemonic: 'KIKO → "KIJK, Ozo!" → je kijkt en vraagt: wát is dat?',
    examples: [
      { pap: 'Kiko bo ke bebe?', nl: 'Wat wil je drinken?' },
      { pap: 'Kiko bo a hasi ayera?', nl: 'Wat heb je gisteren gedaan?' }
    ]
  },
  {
    id: 'ken',
    title: 'ken',
    meaning: 'wie',
    explanation: 'Ken vraagt "wie": "Ken a gana?" = wie heeft gewonnen? Pas op: het Nederlandse "ken" (kennen) heeft er niets mee te maken.',
    mnemonic: 'KEN → "Wie KEN jij hier?" → ken = wie.',
    examples: [
      { pap: 'Ken a gana?', nl: 'Wie heeft gewonnen?' },
      { pap: 'Ken ta paga?', nl: 'Wie betaalt?' },
      { pap: 'Ken bo ta?', nl: 'Wie ben jij?' }
    ]
  },
  {
    id: 'kuantu',
    title: 'kuantu',
    meaning: 'hoeveel',
    explanation:
      'Kuantu vraagt "hoeveel": naar prijs, aantal of leeftijd. "Kuantu esaki ta kosta?" = hoeveel kost dit? "Kuantu aña bo tin?" = hoe oud ben je?',
    mnemonic: 'KUANTU → "QUANTUM" / kwantiteit → hoeveel.',
    examples: [
      { pap: 'Kuantu esaki ta kosta?', nl: 'Hoeveel kost dit?' },
      { pap: 'Kuantu aña bo tin?', nl: 'Hoe oud ben je?' }
    ]
  }
];

export const grammarById = Object.fromEntries(grammarTopics.map((g) => [g.id, g])) as Record<GrammarId, GrammarTopic>;

/**
 * GRAMMATICA-INVULVRAGEN (meerkeuze).
 * q('id', grammatica, 'zin met ___', 'Nederlandse hint', [opties], 'antwoord', 'uitleg')
 */
const q = (
  id: string,
  grammar: GrammarId,
  prompt: string,
  hint: string,
  options: string[],
  answer: string,
  explanation: string,
  extra: Partial<GrammarQuestion> = {}
): GrammarQuestion => ({ id: `g-${id}`, grammar, prompt, hint, options, answer, explanation, ...extra });

export const grammarQuestions: GrammarQuestion[] = [
  // ta
  q('ta1', 'ta', 'Mi ___ kome piská.', 'Ik eet vis.', ['ta', 'a', 'lo', 'tin'], 'ta', 'Tegenwoordige tijd: ta vóór het werkwoord.'),
  q('ta2', 'ta', 'E laman ___ bunita.', 'De zee is mooi.', ['ta', 'tin', 'ke', 'a'], 'ta', 'Ta = zijn (is).'),
  q('ta3', 'ta', 'Mi ___ kansá.', 'Ik ben moe.', ['tin', 'ta', 'ke', 'i'], 'ta', 'Ta = zijn (ben).'),
  q('ta4', 'ta', 'E kuminda ___ masha dushi.', 'Het eten wás heel lekker.', ['ta', 'tabata', 'lo', 'tin'], 'tabata', 'Tabata = was (verleden van ta).'),
  // a
  q('a1', 'a', 'Mi ___ kome galiña.', 'Ik heb kip gegeten.', ['a', 'ta', 'lo', 'no'], 'a', 'A vóór het werkwoord = verleden tijd.'),
  q('a2', 'a', 'Ken ___ gana?', 'Wie heeft gewonnen?', ['ta', 'a', 'lo', 'ke'], 'a', 'Het is al gebeurd → a.'),
  q('a3', 'a', 'Ayera mi ___ traha.', 'Gisteren heb ik gewerkt.', ['lo', 'ta', 'a', 'mester'], 'a', '"Ayera" (gisteren) → verleden tijd met a.'),
  // lo
  q('lo1', 'lo', '___ mi kome mañan.', 'Ik zal morgen eten.', ['Lo', 'A', 'Ta', 'No'], 'Lo', 'Toekomst: lo vooraan.'),
  q('lo2', 'lo', '___ nos bai sambuyá mañan.', 'We gaan morgen duiken.', ['Ta', 'Lo', 'A', 'Tin'], 'Lo', '"Mañan" (morgen) → toekomst met lo.'),
  q('lo3', 'lo', 'Kiko ___ bo hasi mañan?', 'Wat ga je morgen doen?', ['a', 'ta', 'lo', 'ke'], 'lo', 'Vraag over morgen → lo.'),
  // ke
  q('ke1', 'ke', 'Mi ___ awa.', 'Ik wil water.', ['ke', 'tin', 'ta', 'por'], 'ke', 'Ke = willen.'),
  q('ke2', 'ke', 'Kiko bo ___ bebe?', 'Wat wil je drinken?', ['ta', 'ke', 'mester', 'a'], 'ke', 'Ke = willen.'),
  q('ke3', 'ke', 'Mi ___ kumpra esaki.', 'Ik wil dit kopen.', ['ke', 'kiko', 'ken', 'tin'], 'ke', 'Ke vóór een werkwoord = willen + werkwoord.'),
  // mester
  q('me1', 'mester', 'Mi ___ bai trabou.', 'Ik moet naar mijn werk.', ['mester', 'ke', 'por', 'tin'], 'mester', 'Mester = moeten.'),
  q('me2', 'mester', 'Mi ___ bebe awa.', 'Ik moet water drinken.', ['por', 'mester', 'a', 'pero'], 'mester', 'Mester = moeten.'),
  q('me3', 'mester', 'Mi ke drumi, pero mi ___ traha.', 'Ik wil slapen, maar ik moet werken.', ['ke', 'mester', 'ta', 'tin'], 'mester', 'Moeten = mester.'),
  // por
  q('po1', 'por', 'Mi ___ purba esaki?', 'Mag ik dit passen?', ['por', 'ke', 'mester', 'tin'], 'por', 'Por = mogen/kunnen.'),
  q('po2', 'por', 'Mi no ___ bin.', 'Ik kan niet komen.', ['ta', 'por', 'a', 'ke'], 'por', 'Kunnen = por; no staat ervoor.'),
  q('po3', 'por', 'Mi ___ paga ku karchi?', 'Kan ik met de kaart betalen?', ['por', 'pero', 'pasobra', 'ta'], 'por', 'Mag/kan ik...? = Mi por...?', { review: true }),
  // no
  q('no1', 'no', 'Mi ___ sa.', 'Ik weet het niet.', ['no', 'ta', 'ke', 'a'], 'no', 'No = niet.'),
  q('no2', 'no', 'Mi ___ tin plaka.', 'Ik heb geen geld.', ['ta', 'no', 'lo', 'i'], 'no', '"Geen" is ook no.'),
  q('no3', 'no', 'E ___ a traha.', 'Hij heeft niet gewerkt.', ['no', 'ke', 'tin', 'pero'], 'no', 'No staat vóór a.'),
  // tin
  q('ti1', 'tin', 'Mi ___ hamber.', 'Ik heb honger.', ['ta', 'tin', 'ke', 'a'], 'tin', 'Honger hébben → tin.'),
  q('ti2', 'tin', '___ pan i keshi.', 'Er is brood en kaas.', ['Ta', 'Tin', 'Ke', 'Lo'], 'Tin', 'Er is / er zijn = tin.'),
  q('ti3', 'tin', 'Kuantu aña bo ___?', 'Hoe oud ben je?', ['ta', 'tin', 'ke', 'por'], 'tin', 'Leeftijd gaat met tin (jaren hebben).'),
  // pasobra
  q('pa1', 'pasobra', 'Mi no por bin, ___ mi ta malu.', 'Ik kan niet komen, want ik ben ziek.', ['pero', 'pasobra', 'i', 'ku'], 'pasobra', 'Reden → pasobra.'),
  q('pa2', 'pasobra', 'Mi mester bebe awa, ___ ta hasi kalor.', 'Ik moet water drinken, want het is warm.', ['pasobra', 'pero', 'i', 'unda'], 'pasobra', 'Reden → pasobra.'),
  q('pa3', 'pasobra', 'Mi ke piská, ___ mi no ta kome karni.', 'Ik wil vis, want ik eet geen vlees.', ['i', 'pero', 'pasobra', 'kiko'], 'pasobra', 'Want/omdat = pasobra.'),
  // pero
  q('pe1', 'pero', 'Mi ke landa, ___ e awa ta friu.', 'Ik wil zwemmen, maar het water is koud.', ['i', 'pero', 'pasobra', 'ken'], 'pero', 'Tegenstelling → pero.'),
  q('pe2', 'pero', 'Mi ke aros, ___ no batata.', 'Ik wil rijst, maar geen aardappel.', ['pero', 'i', 'tin', 'ta'], 'pero', 'Maar = pero.'),
  q('pe3', 'pero', 'E wega tabata bon, ___ nos a pèrdè.', 'De wedstrijd was goed, maar we hebben verloren.', ['pasobra', 'pero', 'i', 'lo'], 'pero', 'Maar = pero.'),
  // i
  q('i1', 'i', 'Tin pan ___ keshi.', 'Er is brood en kaas.', ['i', 'pero', 'ta', 'a'], 'i', 'En = i.'),
  q('i2', 'i', 'Mi mama ___ mi tata ta na kas.', 'Mijn moeder en vader zijn thuis.', ['pero', 'i', 'pasobra', 'no'], 'i', 'En = i.'),
  q('i3', 'i', 'Nos ke dos serbes ___ un awa.', 'Wij willen twee bier en een water.', ['i', 'ke', 'tin', 'kiko'], 'i', 'En = i.'),
  // unda
  q('un1', 'unda', '___ e playa ta?', 'Waar is het strand?', ['Unda', 'Kiko', 'Ken', 'Kuantu'], 'Unda', 'Waar = unda.'),
  q('un2', 'unda', 'Di ___ bo ta?', 'Waar kom je vandaan?', ['kiko', 'unda', 'ken', 'kuantu'], 'unda', 'Di unda = waarvandaan.'),
  q('un3', 'unda', '___ bo ta biba?', 'Waar woon je?', ['Ken', 'Unda', 'Kiko', 'Kuantu'], 'Unda', 'Waar = unda.'),
  // kiko
  q('ki1', 'kiko', '___ bo ta hasi?', 'Wat ben je aan het doen?', ['Kiko', 'Ken', 'Unda', 'Kuantu'], 'Kiko', 'Wat = kiko.'),
  q('ki2', 'kiko', '___ bo ke bebe?', 'Wat wil je drinken?', ['Unda', 'Kiko', 'Ken', 'Pero'], 'Kiko', 'Wat = kiko.'),
  q('ki3', 'kiko', '___ bo a hasi ayera?', 'Wat heb je gisteren gedaan?', ['Ken', 'Kuantu', 'Kiko', 'Unda'], 'Kiko', 'Wat = kiko.'),
  // ken
  q('ke4', 'ken', '___ a gana?', 'Wie heeft gewonnen?', ['Ken', 'Kiko', 'Unda', 'Kuantu'], 'Ken', 'Wie = ken.'),
  q('ke5', 'ken', '___ ta paga?', 'Wie betaalt?', ['Kiko', 'Ken', 'Unda', 'Pasobra'], 'Ken', 'Wie = ken.'),
  q('ke6', 'ken', '___ ta bo amigu?', 'Wie is je vriend?', ['Kuantu', 'Unda', 'Ken', 'Kiko'], 'Ken', 'Wie = ken.'),
  // kuantu
  q('ku1', 'kuantu', '___ esaki ta kosta?', 'Hoeveel kost dit?', ['Kuantu', 'Kiko', 'Ken', 'Unda'], 'Kuantu', 'Hoeveel = kuantu.'),
  q('ku2', 'kuantu', '___ aña bo tin?', 'Hoe oud ben je?', ['Ken', 'Kuantu', 'Kiko', 'Unda'], 'Kuantu', 'Leeftijd vragen = kuantu aña.'),
  q('ku3', 'kuantu', '___ e kuminda ta kosta?', 'Hoeveel kost het eten?', ['Unda', 'Ken', 'Kiko', 'Kuantu'], 'Kuantu', 'Hoeveel = kuantu.')
];
