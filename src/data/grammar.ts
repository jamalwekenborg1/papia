import type { BlockSentence, GrammarGroup, GrammarId, SlotRole, GrammarJudgment, GrammarQuestion, GrammarTopic, GrammarTransform } from './types';

/**
 * GRAMMATICA – uitleg, ezelsbruggetjes en voorbeelden.
 * Volgorde = volgorde waarin de lessen de grammatica introduceren.
 */
export const grammarTopics: GrammarTopic[] = [
  {
    id: 'ta',
    title: 'ta',
    group: 'tijden',
    markers: ['ta', 'tabata'],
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
    group: 'tijden',
    markers: ['a'],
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
    group: 'tijden',
    markers: ['lo'],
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
    group: 'modaal',
    markers: ['ke'],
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
    group: 'modaal',
    markers: ['mester'],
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
    group: 'modaal',
    markers: ['por'],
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
    group: 'zinsbouw',
    markers: ['no'],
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
    group: 'zinsbouw',
    markers: ['tin'],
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
    group: 'verbinden',
    markers: ['pasobra'],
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
    group: 'verbinden',
    markers: ['pero'],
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
    group: 'verbinden',
    markers: ['i'],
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
    group: 'vragen',
    markers: ['unda'],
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
    group: 'vragen',
    markers: ['kiko'],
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
    group: 'vragen',
    markers: ['ken'],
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
    group: 'vragen',
    markers: ['kuantu'],
    meaning: 'hoeveel',
    explanation:
      'Kuantu vraagt "hoeveel": naar prijs, aantal of leeftijd. "Kuantu esaki ta kosta?" = hoeveel kost dit? "Kuantu aña bo tin?" = hoe oud ben je?',
    mnemonic: 'KUANTU → "QUANTUM" / kwantiteit → hoeveel.',
    examples: [
      { pap: 'Kuantu esaki ta kosta?', nl: 'Hoeveel kost dit?' },
      { pap: 'Kuantu aña bo tin?', nl: 'Hoe oud ben je?' }
    ]
  },
  // ── Uitbreiding: 15 extra onderwerpen ───────────────────
  {
    id: 'pronomen',
    title: 'mi, bo, e, nos, boso, nan',
    group: 'zinsbouw',
    markers: [],
    meaning: 'persoonlijke voornaamwoorden',
    explanation:
      'Ik = mi, jij = bo, hij/zij/het = e, wij = nos, jullie = boso, zij (meervoud) = nan. Het werkwoord verandert nooit: mi ta kome, bo ta kome, nan ta kome. Dezelfde woorden gebruik je ook als lijdend voorwerp: "E ta stima mi" = hij houdt van mij. Met nadruk zeg je ami, abo, ele.',
    mnemonic: 'BOSO = BO + SO(ort) → een héle soort "bo\'s" = jullie. E = Eén woordje voor hij, zij én het. NAN = "NA Nou, die allemaal" → zij (meer mensen).',
    examples: [
      { pap: 'Nos ta bai playa.', nl: 'Wij gaan naar het strand.' },
      { pap: 'Boso ta kontentu?', nl: 'Zijn jullie blij?' },
      { pap: 'Nan tin hamber.', nl: 'Zij hebben honger.' }
    ],
    tip: 'Geen vervoeging! Leer alleen de zes woordjes; het werkwoord blijft altijd hetzelfde.'
  },
  {
    id: 'lidwoord',
    title: 'e / un',
    group: 'zinsbouw',
    markers: ['e', 'un'],
    meaning: 'de / het en een',
    explanation:
      'Papiamentu heeft maar één woord voor "de" én "het": e. "E kas" = het huis, "e playa" = het strand. "Een" is un: "un kas" = een huis. Un betekent ook het getal één.',
    mnemonic: 'E = "Eén bepaalde" → dé of hét. UN = net als in het Frans: un = een. Nooit meer twijfelen tussen de en het!',
    examples: [
      { pap: 'E kas ta grandi.', nl: 'Het huis is groot.' },
      { pap: 'Mi tin un outo.', nl: 'Ik heb een auto.' },
      { pap: 'Mi ke un serbes.', nl: 'Ik wil een bier.' }
    ],
    tip: 'Let op: e betekent ook "hij/zij/het" (E ta bon = het is goed). De plek in de zin verraadt welke het is.'
  },
  {
    id: 'nan',
    title: '-nan (meervoud)',
    group: 'zinsbouw',
    markers: ['-nan'],
    meaning: 'meervoud',
    explanation:
      'Meervoud maak je door -nan achter het zelfstandig naamwoord te plakken: kas → kasnan (huizen), yu → yunan (kinderen). Na een getal of na hopi (veel) laat je -nan meestal weg: "dos kas" = twee huizen.',
    mnemonic: '-NAN = "NAN" betekent ook "zij (meervoud)" → je plakt "zij-allemaal" achter het woord. Maar: telwoord ervoor? Dan is -nan overbodig, je telt al!',
    examples: [
      { pap: 'E kasnan ta bunita.', nl: 'De huizen zijn mooi.' },
      { pap: 'Unda e yunan ta?', nl: 'Waar zijn de kinderen?' },
      { pap: 'Mi tin dos kachó.', nl: 'Ik heb twee honden.' }
    ]
  },
  {
    id: 'bezit',
    title: 'mi, bo, su… (bezit)',
    group: 'zinsbouw',
    markers: [],
    meaning: 'mijn, jouw, zijn/haar, ons, jullie, hun',
    explanation:
      'Bezit zeg je met dezelfde woordjes vóór het zelfstandig naamwoord: mi kas (mijn huis), bo kas (jouw huis), nos kas, boso kas, nan kas. Eén uitzondering: zijn/haar = su (niet e!): "su kas". Bezit van een naam gaat met di: "e kas di Maria" = het huis van Maria.',
    mnemonic: 'SU = "Speciale Uitzondering" → alleen bij hij/zij verandert e in su. "Di" = "DIt is van…".',
    examples: [
      { pap: 'Esaki ta mi kas.', nl: 'Dit is mijn huis.' },
      { pap: 'Su yu ta malu.', nl: 'Zijn/haar kind is ziek.' },
      { pap: 'Nos kas ta serka.', nl: 'Ons huis is dichtbij.' }
    ]
  },
  {
    id: 'tabata',
    title: 'tabata',
    group: 'tijden',
    markers: ['tabata'],
    meaning: 'was / was aan het',
    explanation:
      'Tabata is de verleden vorm van ta. Het betekent "was/waren" (E kuminda tabata dushi = het eten was lekker) of "was aan het …" vóór een werkwoord (Mi tabata traha = ik was aan het werk). Gebruik a voor een afgeronde handeling en tabata voor een toestand of iets dat bezig was.',
    mnemonic: 'TA-BA-TA = TA met een BAgage-tas uit het verleden → "ta" van toen. A = afgerond (klik, klaar); TABATA = een film van toen (het liep nog).',
    examples: [
      { pap: 'Mi tabata kansá.', nl: 'Ik was moe.' },
      { pap: 'E wega tabata bon.', nl: 'De wedstrijd was goed.' },
      { pap: 'Kiko bo tabata hasi?', nl: 'Wat was je aan het doen?' }
    ]
  },
  {
    id: 'kon',
    title: 'kon',
    group: 'vragen',
    markers: ['kon'],
    meaning: 'hoe',
    explanation:
      'Kon vraagt "hoe": "Kon bo ta?" = hoe gaat het met je? "Kon bo yama?" = hoe heet je? Net als de andere vraagwoorden staat kon vooraan.',
    mnemonic: 'KON → "Hoe KON dat nou?" → kon = hoe. Alle vraagwoorden beginnen met K (Kiko, Ken, Kuantu, Kon) – behalve Unda.',
    examples: [
      { pap: 'Kon bo ta?', nl: 'Hoe gaat het met je?' },
      { pap: 'Kon mi por bai playa?', nl: 'Hoe kom ik bij het strand?' },
      { pap: 'Kon e kuminda tabata?', nl: 'Hoe was het eten?' }
    ]
  },
  {
    id: 'kaba',
    title: 'kaba',
    group: 'tijden',
    markers: ['kaba'],
    meaning: 'al / klaar / afgelopen',
    explanation:
      'Kaba aan het eind van een zin met a betekent "al": "Mi a kome kaba" = ik heb al gegeten. Als werkwoord betekent kaba "klaar zijn / ophouden": "E wega a kaba" = de wedstrijd is afgelopen. "Nog niet" is ainda no: "Mi no a kome ainda".',
    mnemonic: 'KABA = "KAst dicht, BAsta!" → het is af. Kaba staat achteraan, als een punt achter iets wat klaar is.',
    examples: [
      { pap: 'Mi a kome kaba.', nl: 'Ik heb al gegeten.' },
      { pap: 'E bùs a bai kaba.', nl: 'De bus is al weg.' },
      { pap: 'E wega a kaba.', nl: 'De wedstrijd is afgelopen.' }
    ]
  },
  {
    id: 'sa',
    title: 'sa',
    group: 'tijden',
    markers: ['sa'],
    meaning: 'weten · kunnen · gewoonlijk',
    explanation:
      'Sa betekent "weten": "Mi no sa" = ik weet het niet. Vóór een werkwoord betekent het "weten hoe / kunnen": "Mi sa landa" = ik kan zwemmen. Het kan ook een gewoonte aangeven: "Mi sa bai playa djadumingu" = op zondag ga ik meestal naar het strand.',
    mnemonic: 'SA = "Snap Alles" → weten / kunnen. En als gewoonte: "Steeds Altijd".',
    examples: [
      { pap: 'Mi no sa.', nl: 'Ik weet het niet.' },
      { pap: 'Mi sa landa.', nl: 'Ik kan zwemmen.', review: true },
      { pap: 'Mi sa bai playa djadumingu.', nl: 'Op zondag ga ik meestal naar het strand.', review: true }
    ],
    tip: 'Het gewoonte-gebruik van sa is ter controle gemarkeerd; vraag een moedertaalspreker welke betekenis bedoeld is.'
  },
  {
    id: 'tinku',
    title: 'tin ku',
    group: 'modaal',
    markers: ['tin'],
    meaning: 'moeten (verplicht)',
    explanation:
      'Naast mester kun je "moeten" ook zeggen met tin ku: "Mi tin ku bai" = ik moet gaan. Ontkennend: "Bo no tin ku bin" = je hoeft niet te komen.',
    mnemonic: 'TIN KU = "hebben + te" → precies het Engelse "I HAVE TO". Mi tin ku = I have to.',
    examples: [
      { pap: 'Mi tin ku bai.', nl: 'Ik moet gaan.' },
      { pap: 'Nos tin ku traha mañan.', nl: 'Wij moeten morgen werken.' },
      { pap: 'Bo no tin ku bin.', nl: 'Je hoeft niet te komen.' }
    ]
  },
  {
    id: 'ku',
    title: 'ku',
    group: 'voorzetsels',
    markers: ['ku'],
    meaning: 'met / dan',
    explanation:
      'Ku betekent "met": "Mi ta bai ku mi amigu" = ik ga met mijn vriend. In een vergelijking betekent ku "dan": "mas grandi ku…" = groter dan…',
    mnemonic: 'KU = KUmpel → je doet het sámen MET je kumpel. En bij vergelijken: "groter KU" = groter dan.',
    examples: [
      { pap: 'Mi ta bai ku mi amigu.', nl: 'Ik ga met mijn vriend.' },
      { pap: 'Un kòfi ku lechi, por fabor.', nl: 'Een koffie met melk, alstublieft.' },
      { pap: 'Mi ta papia ku bo.', nl: 'Ik praat met jou.' }
    ]
  },
  {
    id: 'pa',
    title: 'pa',
    group: 'voorzetsels',
    markers: ['pa'],
    meaning: 'voor / om te',
    explanation:
      'Pa betekent "voor": "Esaki ta pa bo" = dit is voor jou. Vóór een werkwoord betekent het "om te": "Mi a bin pa traha" = ik ben gekomen om te werken.',
    mnemonic: 'PA = PAkje → een pakje vóór jou. Of PAd → de weg naar een doel: om te.',
    examples: [
      { pap: 'Esaki ta pa bo.', nl: 'Dit is voor jou.' },
      { pap: 'Mi a bin pa traha.', nl: 'Ik ben gekomen om te werken.' },
      { pap: 'Masha danki pa e kuminda.', nl: 'Heel erg bedankt voor het eten.' }
    ]
  },
  {
    id: 'na',
    title: 'na',
    group: 'voorzetsels',
    markers: ['na'],
    meaning: 'in / op / te (plaats)',
    explanation:
      'Na geeft een plaats aan: "Mi ta biba na Hulanda" = ik woon in Nederland, "E ta na kas" = hij is thuis, "na playa" = op het strand. Eén woordje voor in, op en te.',
    mnemonic: 'NA = NAvigatie → het zegt wáár je bent. Eén pin op de kaart: in, op of te – altijd na.',
    examples: [
      { pap: 'Mi ta biba na Hulanda.', nl: 'Ik woon in Nederland.' },
      { pap: 'E ta na kas.', nl: 'Hij is thuis.' },
      { pap: 'Na Kòrsou tin hopi playa.', nl: 'Op Curaçao zijn veel stranden.' }
    ]
  },
  {
    id: 'di',
    title: 'di',
    group: 'voorzetsels',
    markers: ['di'],
    meaning: 'van / uit',
    explanation:
      'Di betekent "van" of "uit": "Mi ta di Hulanda" = ik kom uit Nederland, "e kas di mi mama" = het huis van mijn moeder, "un glas di awa" = een glas water.',
    mnemonic: 'DI = "DIt is van…" → bezit of herkomst. Na = waar je bent, di = waar je vandaan komt.',
    examples: [
      { pap: 'Mi ta di Hulanda.', nl: 'Ik kom uit Nederland.' },
      { pap: 'Esaki ta e outo di Pedro.', nl: 'Dit is de auto van Pedro.' },
      { pap: 'Un glas di awa, por fabor.', nl: 'Een glas water, alstublieft.' }
    ]
  },
  {
    id: 'mas',
    title: 'mas … ku',
    group: 'zinsbouw',
    markers: ['mas'],
    meaning: 'meer / -er dan / het -st',
    explanation:
      'Mas betekent "meer". Vóór een bijvoeglijk naamwoord maakt het de vergrotende trap: mas karu = duurder. "Dan" is ku: "Kòrsou ta mas kayente ku Hulanda" = Curaçao is warmer dan Nederland. Met e ervoor wordt het de overtreffende trap: "e mas bunita" = de mooiste.',
    mnemonic: 'MAS = "MASsa" → méér. Vergelijken = MAS … KU (net als het Spaanse más … que).',
    examples: [
      { pap: 'Kòrsou ta mas kayente ku Hulanda.', nl: 'Curaçao is warmer dan Nederland.' },
      { pap: 'Esaki ta mas barata ku esei.', nl: 'Dit is goedkoper dan dat.' },
      { pap: 'Mi ke mas awa, por fabor.', nl: 'Ik wil meer water, alstublieft.' }
    ]
  },
  {
    id: 'gebiedend',
    title: 'Bin! Bai! Ban!',
    group: 'zinsbouw',
    markers: [],
    meaning: 'gebiedende wijs (opdrachten)',
    explanation:
      'Een opdracht geef je met alleen het kale werkwoord, zonder mi, bo of ta: "Bin aki!" = kom hier! Verbieden doe je met no ervoor: "No bai!" = ga niet! "Ban …" betekent "laten we …": "Ban bai!" = laten we gaan!',
    mnemonic: 'KAAL = BEVEL → haal alles weg, alleen het werkwoord blijft. BAN = "BANd met elkaar" → laten wíj het samen doen.',
    examples: [
      { pap: 'Bin aki!', nl: 'Kom hier!' },
      { pap: 'No bai!', nl: 'Ga niet!' },
      { pap: 'Ban bai!', nl: 'Laten we gaan!' }
    ],
    tip: 'Beleefd maken? Zet er "por fabor" achter: "Sinta, por fabor." = Ga zitten, alstublieft.'
  },
  // ── Zinsbouw: hoe bouw je een zin? ──────────────────────
  {
    id: 'volgorde',
    title: 'Woordvolgorde',
    group: 'zinnen',
    markers: [],
    meaning: 'wie – doet – wat – waar – wanneer',
    explanation:
      'Een Papiamentse zin heeft een vaste volgorde: wie (mi) → eventueel no → tijdwoordje of ke/por/mester (ta, a…) → werkwoord (kome) → wat (piská) → waar (na playa) → met wie (ku …) → wanneer (ayera). Het werkwoord verandert nooit en er is geen omkering zoals in het Nederlands: "Ayera mi a kome" (gisteren ík heb gegeten), níet "ayera a mi kome".',
    mnemonic: 'Stel de vraag "WIE DOET WAT, WAAR en WANNEER?" – het Papiamentu volgt precies die volgorde. Mi ta kome piská na playa awe.',
    examples: [
      { pap: 'Mi ta kome piská na playa.', nl: 'Ik eet vis op het strand.' },
      { pap: 'Mi a kumpra pan ayera.', nl: 'Ik heb gisteren brood gekocht.' },
      { pap: 'Ayera mi a kumpra pan.', nl: 'Gisteren heb ik brood gekocht.' }
    ],
    tip: 'Nederlands zet het werkwoord vaak op plek 2 ("Gisteren kocht ik"). Papiamentu niet: persoon blijft vóór het werkwoord.'
  },
  {
    id: 'vraagzin',
    title: 'Ja/nee-vragen',
    group: 'zinnen',
    markers: [],
    meaning: 'vragen zonder omdraaien',
    explanation:
      'Een ja/nee-vraag is gewoon dezelfde zin met een vraagteken: "Bo ta kansá." (je bent moe) → "Bo ta kansá?" (ben je moe?). Je draait niets om; je laat alleen je stem aan het eind omhoog gaan. Met een vraagwoord zet je dat vooraan, de rest blijft gelijk: "Kiko bo ta kome?"',
    mnemonic: 'ZELFDE ZIN, ANDER TOONTJE ↗. Niks omdraaien – alleen je stem gaat omhoog, alsof de zin een trap oploopt.',
    examples: [
      { pap: 'Bo tin hamber?', nl: 'Heb je honger?' },
      { pap: 'Bo a kome kaba?', nl: 'Heb je al gegeten?' },
      { pap: 'Bo ke bai ku nos?', nl: 'Wil je met ons mee?' }
    ]
  },
  {
    id: 'bijvnw',
    title: 'kas grandi',
    group: 'zinnen',
    markers: [],
    meaning: 'bijvoeglijk naamwoord áchter het woord',
    explanation:
      'Een bijvoeglijk naamwoord staat meestal áchter het zelfstandig naamwoord: "un kas grandi" = een groot huis, "un serbes friu" = een koud biertje. Een paar korte woordjes, zoals bon, staan ervoor: "bon dia". Na ta blijft het gewoon achteraan: "E kas ta grandi."',
    mnemonic: 'Eerst het DING, dan HOE het is: "kas grandi" = huis-groot. Denk aan een menukaart: "piská fresku" – eerst wat je krijgt, dan hoe.',
    examples: [
      { pap: 'Mi ke un serbes friu.', nl: 'Ik wil een koud biertje.' },
      { pap: 'Nan tin un kas grandi.', nl: 'Zij hebben een groot huis.' },
      { pap: 'E tin un outo blanku.', nl: 'Hij heeft een witte auto.' }
    ],
    tip: 'Meervoud? Dan komt -nan achter het zelfstandig naamwoord, niet achter het bijvoeglijk naamwoord: "e kasnan grandi".'
  },
  {
    id: 'aanwijzend',
    title: 'esaki / esei',
    group: 'zinnen',
    markers: ['esaki', 'esei', 'aki', 'ei'],
    meaning: 'dit / dat · dit huis / dat huis',
    explanation:
      'Losstaand: esaki = dit, esei = dat. Bij een zelfstandig naamwoord maak je een "sandwich": e + woord + aki (dit, hier) of ei (dat, daar): "e kas aki" = dit huis, "e kas ei" = dat huis.',
    mnemonic: 'AKI = hier, EI = daar. ES-AKI = "dit hier", ES-EI = "dat daar". En de sandwich: E … AKI / E … EI – het woord zit er als beleg tussen.',
    examples: [
      { pap: 'Mi ke esaki.', nl: 'Ik wil dit.' },
      { pap: 'E kas aki ta mi kas.', nl: 'Dit huis is mijn huis.' },
      { pap: 'Kuantu e buki ei ta kosta?', nl: 'Hoeveel kost dat boek?' }
    ]
  },
  {
    id: 'tijdwoord',
    title: 'ayera, awe, mañan',
    group: 'zinnen',
    markers: ['ayera', 'awe', 'mañan', 'awor'],
    meaning: 'plaats van tijdwoorden',
    explanation:
      'Woorden als ayera (gisteren), awe (vandaag), mañan (morgen) en awor (nu) staan vooraan of helemaal achteraan in de zin. Het tijdwoordje (a, ta, lo) past zich aan: ayera → a, awor → ta, mañan → lo. Er volgt géén omdraaiing: "Awe mi ta traha."',
    mnemonic: 'Tijdwoorden zijn BOEKENSTEUNEN: ze staan links of rechts van de zin, nooit ertussen. En ze kiezen hun maatje: AYERA-A, AWOR-TA, MAÑAN-LO.',
    examples: [
      { pap: 'Ayera mi a traha.', nl: 'Gisteren heb ik gewerkt.' },
      { pap: 'Mi ta traha awe.', nl: 'Ik werk vandaag.' },
      { pap: 'Mañan lo nos bai playa.', nl: 'Morgen gaan we naar het strand.' }
    ]
  },
  {
    id: 'kuzin',
    title: 'ku (die / dat)',
    group: 'zinnen',
    markers: ['ku'],
    meaning: 'zinnen koppelen: die / dat',
    explanation:
      'Ku koppelt een tweede zin vast. Na een persoon of ding betekent het "die/dat": "E hende ku ta biba aki" = de persoon die hier woont. Na werkwoorden als sa (weten) of kere (denken) betekent het "dat": "Mi sa ku bo ta kansá" = ik weet dat je moe bent. Na ku blijft de woordvolgorde normaal.',
    mnemonic: 'KU = KoppelstUk. Je kent ku al als "met": het plakt dingen samen. Hier plakt het een hele zin vast. Werkwoord niet naar achteren zoals in het Nederlands!',
    examples: [
      { pap: 'Mi sa ku bo ta kansá.', nl: 'Ik weet dat je moe bent.' },
      { pap: 'Mi ta kere ku e ta bin.', nl: 'Ik denk dat hij komt.' },
      { pap: 'E hende ku ta biba aki ta mi amigu.', nl: 'De persoon die hier woont is mijn vriend.' }
    ]
  },
  {
    id: 'si',
    title: 'si (als)',
    group: 'zinnen',
    markers: ['si'],
    meaning: 'als / indien',
    explanation:
      'Si begint een voorwaarde: "Si bo ke, nos por bai" = als je wilt, kunnen we gaan. Na de komma begint gewoon een nieuwe zin met de normale volgorde (persoon eerst). Voor de toekomst gebruik je vaak lo: "Si mi tin plaka, lo mi kumpra un outo."',
    mnemonic: 'SI = "Stel, Ik…" → als. (In het Spaans is si ook "als".) Let op: sí mét accent betekent "ja".',
    examples: [
      { pap: 'Si bo ke, nos por bai.', nl: 'Als je wilt, kunnen we gaan.' },
      { pap: 'Si bo tin hamber, bo por kome.', nl: 'Als je honger hebt, kun je eten.' },
      { pap: 'Si mi tin plaka, lo mi kumpra un outo.', nl: 'Als ik geld heb, koop ik een auto.' }
    ]
  },
  {
    id: 'ora',
    title: 'ora (wanneer / toen)',
    group: 'zinnen',
    markers: ['ora'],
    meaning: 'wanneer / toen · tijdzin',
    explanation:
      'Ora betekent "uur/tijd", maar aan het begin van een bijzin "wanneer" of "toen": "Ora mi tabata chikí, mi tabata biba na Hulanda" = toen ik klein was, woonde ik in Nederland. Ook hier: na de komma persoon eerst, geen omdraaiing. "Ki ora?" = hoe laat?',
    mnemonic: 'ORA = hOuR / hORloge → het gaat over tijd: wanneer, toen. Op de klok kijken: "Ki ora ta?" = hoe laat is het?',
    examples: [
      { pap: 'Ora mi tabata chikí, mi tabata biba na Hulanda.', nl: 'Toen ik klein was, woonde ik in Nederland.' },
      { pap: 'Ora bo yega, yama mi.', nl: 'Bel me wanneer je aankomt.' },
      { pap: 'Ora mi ta kansá, mi ta drumi.', nl: 'Als ik moe ben, ga ik slapen.' }
    ]
  },
  {
    id: 'nada',
    title: 'no … nada / nunka',
    group: 'zinnen',
    markers: ['nada', 'nunka'],
    meaning: 'niets / nooit (dubbele ontkenning)',
    explanation:
      'In het Papiamentu blijft no gewoon staan naast nada (niets) en nunka (nooit): "Mi no tin nada" = ik heb niets (letterlijk: ik heb niet niets). "Mi no ta bebe serbes nunka" = ik drink nooit bier. In het Nederlands is dat fout, in het Papiamentu juist goed!',
    mnemonic: 'NO + NADA = NADA DUBBEL. Twee keer nee is nog steeds nee – net als in het Spaans ("no tengo nada"). No blijft altijd op zijn vaste plek na de persoon.',
    examples: [
      { pap: 'Mi no tin nada.', nl: 'Ik heb niets.' },
      { pap: 'Mi no a kome nada.', nl: 'Ik heb niets gegeten.' },
      { pap: 'Mi no ta bebe serbes nunka.', nl: 'Ik drink nooit bier.' }
    ]
  },
  {
    id: 'tambe',
    title: 'tambe / tampoko',
    group: 'zinnen',
    markers: ['tambe', 'tampoko'],
    meaning: 'ook / ook niet',
    explanation:
      'Tambe (ook) staat meestal achteraan: "Mi ke un serbes tambe" = ik wil ook een biertje. Kort antwoord: "Ami tambe!" = ik ook! Ontkennend gebruik je tampoko: "Mi no sa tampoko" = ik weet het ook niet; "Ami tampoko" = ik ook niet.',
    mnemonic: 'TAMBE = staartje achteraan: "…tambe!" = …ook! TAMPOKO = tambe mét een POKO (een beetje) nee erin → ook niet.',
    examples: [
      { pap: 'Ami tambe!', nl: 'Ik ook!' },
      { pap: 'Mi ke un serbes tambe.', nl: 'Ik wil ook een biertje.' },
      { pap: 'Mi no sa tampoko.', nl: 'Ik weet het ook niet.' }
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
  q('ku3', 'kuantu', '___ e kuminda ta kosta?', 'Hoeveel kost het eten?', ['Unda', 'Ken', 'Kiko', 'Kuantu'], 'Kuantu', 'Hoeveel = kuantu.'),
  // pronomen
  q('pr1', 'pronomen', '___ ta bai playa.', 'Wij gaan naar het strand.', ['Nos', 'Nan', 'Boso', 'Mi'], 'Nos', 'Wij = nos.'),
  q('pr2', 'pronomen', '___ ta kontentu?', 'Zijn jullie blij?', ['Nos', 'Boso', 'Nan', 'E'], 'Boso', 'Jullie = boso (BO + SO).'),
  q('pr3', 'pronomen', '___ tin hamber.', 'Zij (meervoud) hebben honger.', ['E', 'Nos', 'Nan', 'Bo'], 'Nan', 'Zij (meervoud) = nan.'),
  q('pr4', 'pronomen', '___ ta mi amigu.', 'Hij is mijn vriend.', ['E', 'Su', 'Nan', 'Un'], 'E', 'Hij/zij/het = e.'),
  // lidwoord
  q('lw1', 'lidwoord', '___ kas ta grandi.', 'Het huis is groot.', ['E', 'Un', 'Su', 'Nan'], 'E', 'De/het = e.'),
  q('lw2', 'lidwoord', 'Mi tin ___ outo.', 'Ik heb een auto.', ['e', 'un', 'nan', 'di'], 'un', 'Een = un.'),
  q('lw3', 'lidwoord', 'Mi ke ___ serbes.', 'Ik wil een bier.', ['un', 'e', 'su', 'na'], 'un', 'Een = un.'),
  q('lw4', 'lidwoord', '___ playa ta bunita.', 'Het strand is mooi.', ['Un', 'E', 'Nos', 'Di'], 'E', 'Er is maar één woord voor de én het: e.'),
  // nan (meervoud)
  q('mv1', 'nan', 'E ___ ta bunita.', 'De huizen zijn mooi.', ['kas', 'kasnan', 'nan kas', 'kases'], 'kasnan', 'Meervoud: -nan achter het woord.'),
  q('mv2', 'nan', 'Unda e ___ ta?', 'Waar zijn de kinderen?', ['yunan', 'yu', 'yus', 'nan yu'], 'yunan', 'Yu + nan = yunan.'),
  q('mv3', 'nan', 'Mi tin dos ___.', 'Ik heb twee honden.', ['kachó', 'kachónan', 'kachós', 'nan kachó'], 'kachó', 'Na een getal laat je -nan weg.'),
  q('mv4', 'nan', 'E ___ ta hunga.', 'De kinderen spelen.', ['yunan', 'yu', 'nan', 'yus'], 'yunan', 'Meervoud: -nan achter het woord.'),
  // bezit
  q('bz1', 'bezit', 'Esaki ta ___ kas.', 'Dit is mijn huis.', ['mi', 'su', 'bo', 'e'], 'mi', 'Mijn = mi.'),
  q('bz2', 'bezit', '___ yu ta malu.', 'Haar kind is ziek.', ['E', 'Su', 'Nan', 'Mi'], 'Su', 'Zijn/haar = su (niet e!).'),
  q('bz3', 'bezit', '___ kas ta serka.', 'Ons huis is dichtbij.', ['Nos', 'Nan', 'Boso', 'Su'], 'Nos', 'Ons = nos.'),
  q('bz4', 'bezit', 'Maria i ___ mama ta bin.', 'Maria en haar moeder komen.', ['e', 'su', 'nan', 'un'], 'su', 'Haar = su.'),
  // tabata
  q('tb1', 'tabata', 'Mi ___ kansá.', 'Ik wás moe.', ['ta', 'tabata', 'a', 'lo'], 'tabata', 'Was = tabata.'),
  q('tb2', 'tabata', 'Kiko bo ___ hasi?', 'Wat was je aan het doen?', ['tabata', 'lo', 'ta', 'sa'], 'tabata', 'Was aan het … = tabata.'),
  q('tb3', 'tabata', 'E wega ___ bon.', 'De wedstrijd was goed.', ['tin', 'tabata', 'ta', 'kaba'], 'tabata', 'Toestand in het verleden → tabata.'),
  // kon
  q('ko1', 'kon', '___ bo ta?', 'Hoe gaat het met je?', ['Kon', 'Ken', 'Kiko', 'Unda'], 'Kon', 'Hoe = kon.'),
  q('ko2', 'kon', '___ bo yama?', 'Hoe heet je?', ['Ken', 'Kon', 'Kuantu', 'Kiko'], 'Kon', 'Hoe = kon.'),
  q('ko3', 'kon', '___ e kuminda tabata?', 'Hoe was het eten?', ['Kiko', 'Unda', 'Kon', 'Ken'], 'Kon', 'Hoe = kon.'),
  // kaba
  q('kb1', 'kaba', 'Mi a kome ___.', 'Ik heb al gegeten.', ['kaba', 'ainda', 'lo', 'ta'], 'kaba', 'Al = kaba (achteraan).'),
  q('kb2', 'kaba', 'Mi no a kome ___.', 'Ik heb nog niet gegeten.', ['kaba', 'ainda', 'tabata', 'mas'], 'ainda', 'Nog niet = no … ainda.'),
  q('kb3', 'kaba', 'E wega a ___.', 'De wedstrijd is afgelopen.', ['kaba', 'bai', 'sa', 'kon'], 'kaba', 'Kaba = afgelopen / klaar.'),
  // sa
  q('sa1', 'sa', 'Mi no ___.', 'Ik weet het niet.', ['sa', 'ta', 'tin', 'ke'], 'sa', 'Weten = sa.'),
  q('sa2', 'sa', 'Mi ___ landa.', 'Ik kan zwemmen (ik weet hoe).', ['sa', 'kaba', 'tabata', 'lo'], 'sa', 'Sa + werkwoord = weten hoe / kunnen.', { review: true }),
  q('sa3', 'sa', 'Bo ___ unda e playa ta?', 'Weet jij waar het strand is?', ['sa', 'ke', 'tin', 'mas'], 'sa', 'Weten = sa.'),
  // tin ku
  q('tk1', 'tinku', 'Mi tin ___ bai.', 'Ik moet gaan.', ['ku', 'pa', 'di', 'na'], 'ku', 'Moeten = tin ku.'),
  q('tk2', 'tinku', 'Nos ___ ku traha mañan.', 'Wij moeten morgen werken.', ['tin', 'ta', 'ke', 'sa'], 'tin', 'Moeten = tin ku (I have to).'),
  q('tk3', 'tinku', 'Bo no ___ ku bin.', 'Je hoeft niet te komen.', ['tin', 'ta', 'por', 'ke'], 'tin', 'Niet hoeven = no tin ku.'),
  // ku
  q('kw1', 'ku', 'Mi ta bai ___ mi amigu.', 'Ik ga met mijn vriend.', ['ku', 'pa', 'na', 'di'], 'ku', 'Met = ku.'),
  q('kw2', 'ku', 'Un kòfi ___ lechi, por fabor.', 'Een koffie met melk, alstublieft.', ['di', 'ku', 'pa', 'i'], 'ku', 'Met = ku.'),
  q('kw3', 'ku', 'Mi ta papia ___ bo.', 'Ik praat met jou.', ['na', 'pa', 'ku', 'di'], 'ku', 'Met = ku.'),
  // pa
  q('pv1', 'pa', 'Esaki ta ___ bo.', 'Dit is voor jou.', ['pa', 'ku', 'na', 'di'], 'pa', 'Voor = pa.'),
  q('pv2', 'pa', 'Mi a bin ___ traha.', 'Ik ben gekomen om te werken.', ['ku', 'di', 'pa', 'na'], 'pa', 'Om te = pa.'),
  q('pv3', 'pa', 'Masha danki ___ e kuminda.', 'Heel erg bedankt voor het eten.', ['pa', 'di', 'ku', 'na'], 'pa', 'Bedankt voor = danki pa.'),
  // na
  q('nv1', 'na', 'Mi ta biba ___ Hulanda.', 'Ik woon in Nederland.', ['na', 'di', 'pa', 'ku'], 'na', 'In (plaats) = na.'),
  q('nv2', 'na', 'E ta ___ kas.', 'Hij is thuis.', ['di', 'na', 'ku', 'pa'], 'na', 'Thuis = na kas.'),
  q('nv3', 'na', 'Nos ta ___ playa.', 'We zijn op het strand.', ['ku', 'pa', 'na', 'di'], 'na', 'Op (plaats) = na.'),
  // di
  q('dv1', 'di', 'Mi ta ___ Hulanda.', 'Ik kom uit Nederland.', ['na', 'di', 'pa', 'ku'], 'di', 'Uit/van = di.'),
  q('dv2', 'di', 'Esaki ta e outo ___ Pedro.', 'Dit is de auto van Pedro.', ['di', 'su', 'na', 'ku'], 'di', 'Van (bezit) = di.'),
  q('dv3', 'di', 'Un glas ___ awa, por fabor.', 'Een glas water, alstublieft.', ['ku', 'na', 'di', 'pa'], 'di', 'Een glas (van) water = un glas di awa.'),
  // mas
  q('ms1', 'mas', 'Kòrsou ta mas kayente ___ Hulanda.', 'Curaçao is warmer dan Nederland.', ['ku', 'di', 'pa', 'mas'], 'ku', 'Dan = ku (mas … ku).'),
  q('ms2', 'mas', 'Esaki ta ___ barata ku esei.', 'Dit is goedkoper dan dat.', ['mas', 'hopi', 'tin', 'ku'], 'mas', 'Vergelijken: mas + bijvoeglijk naamwoord.'),
  q('ms3', 'mas', 'Mi ke ___ awa, por fabor.', 'Ik wil meer water, alstublieft.', ['mas', 'kaba', 'un', 'su'], 'mas', 'Meer = mas.'),
  // gebiedend
  q('gb1', 'gebiedend', '___ aki!', 'Kom hier!', ['Bin', 'Bo ta bin', 'Mi bin', 'Ta bin'], 'Bin', 'Opdracht = kaal werkwoord.'),
  q('gb2', 'gebiedend', '___ bai!', 'Laten we gaan!', ['Ban', 'Nos', 'No', 'Lo'], 'Ban', 'Laten we = ban.'),
  q('gb3', 'gebiedend', '___ bai!', 'Ga niet!', ['No', 'Ban', 'Ta', 'A'], 'No', 'Verbod = no + werkwoord.'),
  // extra oefening voor de basis
  q('ta5', 'ta', 'Nan ___ biba na Kòrsou.', 'Zij wonen op Curaçao.', ['ta', 'a', 'tin', 'lo'], 'ta', 'Tegenwoordige tijd: ta.'),
  q('a4', 'a', 'Nos ___ bai playa ayera.', 'Wij zijn gisteren naar het strand gegaan.', ['ta', 'lo', 'a', 'sa'], 'a', 'Ayera → verleden tijd met a.'),
  q('lo4', 'lo', '___ e bùs bin mañan?', 'Komt de bus morgen?', ['Lo', 'A', 'Ta', 'Kaba'], 'Lo', 'Mañan → toekomst met lo.'),
  q('no4', 'no', 'Mi ___ ke karni.', 'Ik wil geen vlees.', ['no', 'ta', 'tin', 'kaba'], 'no', 'No staat direct na de persoon.'),
  q('ti4', 'tin', 'Mi ___ dos ruman.', 'Ik heb twee broers/zussen.', ['ta', 'tin', 'ke', 'sa'], 'tin', 'Hebben = tin.'),
  // ── zinsbouw ──
  // volgorde
  q('vo1', 'volgorde', 'Ayera ___ a kumpra pan.', 'Gisteren heb ik brood gekocht.', ['mi', 'a mi', 'ta', 'lo'], 'mi', 'Persoon blijft vóór a: geen omdraaiing zoals in het Nederlands.'),
  q('vo2', 'volgorde', 'Mi ta kome ___ na playa.', 'Ik eet vis op het strand.', ['piská', 'ayera', 'no', 'ku'], 'piská', 'Wie – doet – wát – waar.'),
  q('vo3', 'volgorde', 'Mi ta kome piská ___.', 'Ik eet vis op het strand.', ['na playa', 'ku playa', 'di playa', 'pa playa'], 'na playa', 'Waar komt na wat: … piská na playa.'),
  q('vo4', 'volgorde', 'Mi ___ a kome.', 'Ik heb niet gegeten.', ['no', 'nada', 'tambe', 'ta'], 'no', 'No direct na de persoon, vóór a.'),
  // vraagzin
  q('vz1', 'vraagzin', 'Bo ___ hamber?', 'Heb je honger?', ['tin', 'ta tin', 'tin bo', 'ke'], 'tin', 'Vraag = zelfde zin + vraagteken: Bo tin hamber?'),
  q('vz2', 'vraagzin', '___ bo ta kome?', 'Wat eet je?', ['Kiko', 'Ta', 'Bo', 'Si'], 'Kiko', 'Vraagwoord vooraan, de rest blijft gelijk.'),
  q('vz3', 'vraagzin', 'Bo ___ kansá?', 'Ben je moe?', ['ta', 'tin', 'a', 'ke'], 'ta', 'Bo ta kansá. → Bo ta kansá?'),
  // bijvnw
  q('bv1', 'bijvnw', 'Mi ke un serbes ___.', 'Ik wil een koud biertje.', ['friu', 'ta friu', 'di friu', 'ku friu'], 'friu', 'Bijvoeglijk naamwoord áchter het woord.'),
  q('bv2', 'bijvnw', 'Nan tin un ___.', 'Zij hebben een groot huis.', ['kas grandi', 'grandi kas', 'kas ta grandi', 'grandi'], 'kas grandi', 'Eerst het ding, dan hoe het is.'),
  q('bv3', 'bijvnw', 'E tin un ___ blanku.', 'Hij heeft een witte auto.', ['outo', 'blanku', 'ta', 'di'], 'outo', 'Outo blanku: ding + kleur.'),
  // aanwijzend
  q('aw1', 'aanwijzend', 'Mi ke ___.', 'Ik wil dit.', ['esaki', 'esei', 'aki', 'e'], 'esaki', 'Dit = esaki.'),
  q('aw2', 'aanwijzend', 'E kas ___ ta mi kas.', 'Dit huis is mijn huis.', ['aki', 'ei', 'esaki', 'di'], 'aki', 'E … aki = dit (hier).'),
  q('aw3', 'aanwijzend', 'Kuantu e buki ___ ta kosta?', 'Hoeveel kost dat boek?', ['ei', 'aki', 'esaki', 'na'], 'ei', 'E … ei = dat (daar).'),
  q('aw4', 'aanwijzend', '___ ta karu.', 'Dat is duur.', ['Esei', 'Esaki', 'Aki', 'Ei'], 'Esei', 'Dat = esei.'),
  // tijdwoord
  q('tw1', 'tijdwoord', '___ mi a traha.', 'Gisteren heb ik gewerkt.', ['Ayera', 'Mañan', 'Awor', 'Awe'], 'Ayera', 'Ayera gaat samen met a.'),
  q('tw2', 'tijdwoord', 'Mañan ___ nos bai playa.', 'Morgen gaan we naar het strand.', ['lo', 'a', 'ta', 'tabata'], 'lo', 'Mañan gaat samen met lo.'),
  q('tw3', 'tijdwoord', 'Mi ta traha ___.', 'Ik werk vandaag.', ['awe', 'ayera', 'mañan', 'kaba'], 'awe', 'Vandaag = awe, achteraan mag ook.'),
  // ku (die/dat)
  q('kz1', 'kuzin', 'Mi sa ___ bo ta kansá.', 'Ik weet dat je moe bent.', ['ku', 'ki', 'si', 'pa'], 'ku', 'Dat = ku.'),
  q('kz2', 'kuzin', 'E hende ___ ta biba aki ta mi amigu.', 'De persoon die hier woont is mijn vriend.', ['ku', 'ken', 'kiko', 'di'], 'ku', 'Die = ku (geen ken!).'),
  q('kz3', 'kuzin', 'Mi ta kere ku e ___.', 'Ik denk dat hij komt.', ['ta bin', 'bin ta', 'a bin ta', 'bin'], 'ta bin', 'Na ku blijft de volgorde normaal: e ta bin.'),
  // si
  q('si1', 'si', '___ bo ke, nos por bai.', 'Als je wilt, kunnen we gaan.', ['Si', 'Ora', 'Pero', 'Ku'], 'Si', 'Als = si.'),
  q('si2', 'si', 'Si bo tin hamber, ___ por kome.', 'Als je honger hebt, kun je eten.', ['bo', 'por bo', 'si', 'ta'], 'bo', 'Na de komma: persoon eerst.'),
  q('si3', 'si', 'Si mi tin plaka, ___ mi kumpra un outo.', 'Als ik geld heb, koop ik een auto.', ['lo', 'a', 'tabata', 'kaba'], 'lo', 'Toekomst → lo.'),
  // ora
  q('or1', 'ora', '___ mi tabata chikí, mi tabata biba na Hulanda.', 'Toen ik klein was, woonde ik in Nederland.', ['Ora', 'Si', 'Unda', 'Pero'], 'Ora', 'Toen = ora.'),
  q('or2', 'ora', 'Ora bo yega, ___ mi.', 'Bel me wanneer je aankomt.', ['yama', 'bo yama', 'ta yama', 'yama bo'], 'yama', 'Opdracht = kaal werkwoord.'),
  q('or3', 'ora', 'Ki ___ ta?', 'Hoe laat is het?', ['ora', 'kon', 'dia', 'si'], 'ora', 'Ki ora? = hoe laat?'),
  // nada / nunka
  q('nd1', 'nada', 'Mi no tin ___.', 'Ik heb niets.', ['nada', 'nunka', 'no', 'tambe'], 'nada', 'Niets = nada, en no blijft staan.'),
  q('nd2', 'nada', 'Mi ___ ta bebe serbes nunka.', 'Ik drink nooit bier.', ['no', 'nada', 'tambe', 'si'], 'no', 'Dubbele ontkenning: no … nunka.'),
  q('nd3', 'nada', 'Mi no a kome ___.', 'Ik heb niets gegeten.', ['nada', 'nunka', 'kaba', 'tampoko'], 'nada', 'No … nada = niets.'),
  // tambe / tampoko
  q('tm1', 'tambe', 'Mi ke un serbes ___.', 'Ik wil ook een biertje.', ['tambe', 'tampoko', 'nada', 'mas'], 'tambe', 'Ook = tambe, achteraan.'),
  q('tm2', 'tambe', 'Mi no sa ___.', 'Ik weet het ook niet.', ['tampoko', 'tambe', 'nunka', 'nada'], 'tampoko', 'Ook niet = tampoko.'),
  q('tm3', 'tambe', 'Ami ___!', 'Ik ook!', ['tambe', 'tampoko', 'si', 'mas'], 'tambe', 'Ik ook = ami tambe.')

];

/** Groepen voor het grammatica-overzicht. */
export const grammarGroups: { id: GrammarGroup; title: string; emoji: string }[] = [
  { id: 'zinnen', title: 'Zinnen bouwen', emoji: '🏗️' },
  { id: 'tijden', title: 'Tijden', emoji: '⏳' },
  { id: 'modaal', title: 'Willen, kunnen, moeten', emoji: '💪' },
  { id: 'vragen', title: 'Vraagwoorden', emoji: '❓' },
  { id: 'verbinden', title: 'Verbindingswoorden', emoji: '🔗' },
  { id: 'voorzetsels', title: 'Voorzetsels', emoji: '📍' },
  { id: 'zinsbouw', title: 'Zinsbouw', emoji: '🧱' }
];

/**
 * GROEPS-EZELSBRUGGETJES – grote geheugensteunen die meerdere onderwerpen verbinden.
 * rows: korte "spiekbriefjes" (woord → betekenis).
 */
export interface GroupMnemonic {
  id: string;
  title: string;
  emoji: string;
  hook: string;
  explanation: string;
  rows: { pap: string; nl: string; hint: string }[];
  example: { pap: string; nl: string };
  grammar: GrammarId[];
}

export const groupMnemonics: GroupMnemonic[] = [
  {
    id: 'zinsplan',
    title: 'Wie doet wat, waar en wanneer?',
    emoji: '🏗️',
    hook: 'Stel jezelf die vraag en vul de antwoorden in, in díe volgorde. Tijdwoorden zijn boekensteunen: vooraan of achteraan.',
    explanation:
      'Papiamentu draait nooit om: de persoon staat altijd vóór het werkwoord, ook na ayera, si of ora, en ook in een vraag. Bouw je zin als een rij blokjes.',
    rows: [
      { pap: '(Ayera)', nl: 'wanneer – boekensteun', hint: 'Vooraan óf achteraan' },
      { pap: 'mi', nl: 'wie', hint: 'Altijd vóór het werkwoord' },
      { pap: 'no', nl: 'niet', hint: 'Direct na de persoon' },
      { pap: 'a / ta / lo / ke', nl: 'tijd of hulpwoord', hint: 'Het "wanneer-woordje"' },
      { pap: 'kome', nl: 'doet', hint: 'Verandert nooit' },
      { pap: 'piská', nl: 'wat', hint: 'Direct na het werkwoord' },
      { pap: 'na playa', nl: 'waar', hint: 'Na wat' },
      { pap: 'ku mi famia', nl: 'met wie', hint: 'Sluit aan' }
    ],
    example: { pap: 'Ayera mi no a kome piská na playa.', nl: 'Gisteren heb ik geen vis gegeten op het strand.' },
    grammar: ['volgorde', 'tijdwoord', 'no']
  },
  {
    id: 'koppelen',
    title: 'Zinnen koppelen: I – PERO – PASOBRA – KU – SI – ORA',
    emoji: '🧩',
    hook: 'Het koppelwoord gaat vooraan, daarna komt een héle gewone zin. Geen werkwoord naar achteren zoals in het Nederlands!',
    explanation:
      'Nederlands: "…dat je moe bent" (werkwoord achteraan). Papiamentu: "…ku bo ta kansá" (gewone volgorde). Dat maakt lange zinnen veel makkelijker.',
    rows: [
      { pap: 'i', nl: 'en', hint: '+' },
      { pap: 'pero', nl: 'maar', hint: '–' },
      { pap: 'pasobra', nl: 'want / omdat', hint: 'reden' },
      { pap: 'ku', nl: 'die / dat', hint: 'KoppelstUk' },
      { pap: 'si', nl: 'als', hint: 'Stel, Ik…' },
      { pap: 'ora', nl: 'wanneer / toen', hint: 'hORloge' }
    ],
    example: { pap: 'Mi sa ku bo ta kansá, pero si bo ke, nos por bai.', nl: 'Ik weet dat je moe bent, maar als je wilt, kunnen we gaan.' },
    grammar: ['kuzin', 'si', 'ora', 'pero', 'pasobra']
  },
  {
    id: 'tijdlijn',
    title: 'De tijdlijn: A – TA – LO',
    emoji: '⏳',
    hook: 'A-TA-LO: Achter je – Nu – Later. Op alfabet: a komt eerst (verleden), lo het laatst (toekomst).',
    explanation:
      'Het werkwoord verandert nooit. Alleen het tijdwoordje ervoor vertelt wanneer iets gebeurt. Zet ze op een lijn van links (vroeger) naar rechts (later).',
    rows: [
      { pap: 'a', nl: 'verleden (afgerond)', hint: 'A = Achter je' },
      { pap: 'tabata', nl: 'was / was bezig', hint: 'TA met een BAgage-TAs van toen' },
      { pap: 'ta', nl: 'nu / is', hint: 'TA = TAke now' },
      { pap: 'lo', nl: 'toekomst', hint: 'LO = LOoking ahead' },
      { pap: 'kaba', nl: 'al / klaar', hint: 'KABA = Kast dicht, BAsta' }
    ],
    example: { pap: 'Ayera mi a kome, awe mi ta kome, mañan lo mi kome.', nl: 'Gisteren at ik, vandaag eet ik, morgen zal ik eten.' },
    grammar: ['a', 'tabata', 'ta', 'lo', 'kaba']
  },
  {
    id: 'vraagwoorden',
    title: 'De K-familie + Unda',
    emoji: '❓',
    hook: 'Bijna alle vraagwoorden beginnen met een K. De enige zonder K verstopt zich ONDER de tafel: unda = waar.',
    explanation: 'Vraagwoorden staan altijd vooraan in de zin. De rest van de zin blijft gewoon in de normale volgorde.',
    rows: [
      { pap: 'kiko', nl: 'wat', hint: 'KIjK, O! Wat is dat?' },
      { pap: 'ken', nl: 'wie', hint: 'Wie KEN jij hier?' },
      { pap: 'kon', nl: 'hoe', hint: 'Hoe KON dat?' },
      { pap: 'kuantu', nl: 'hoeveel', hint: 'QUANTUM = hoeveelheid' },
      { pap: 'unda', nl: 'waar', hint: 'ONDEr de tafel?' }
    ],
    example: { pap: 'Kiko bo ke? Ken ta paga? Kuantu e ta kosta?', nl: 'Wat wil je? Wie betaalt? Hoeveel kost het?' },
    grammar: ['kiko', 'ken', 'kon', 'kuantu', 'unda']
  },
  {
    id: 'modaal',
    title: 'Keus – Power – Meester',
    emoji: '💪',
    hook: 'KE = Keus (willen), POR = Power (kunnen), MESTER = Meester (moeten). Tin ku = "I have to".',
    explanation: 'Deze woorden staan direct vóór het werkwoord. Je hebt er géén ta bij nodig: "Mi ke kome", niet "Mi ta ke kome".',
    rows: [
      { pap: 'ke', nl: 'willen', hint: 'KEus' },
      { pap: 'por', nl: 'kunnen / mogen', hint: 'POwer' },
      { pap: 'mester', nl: 'moeten', hint: 'MEESTER zegt het' },
      { pap: 'tin ku', nl: 'moeten', hint: 'I HAVE TO' },
      { pap: 'sa', nl: 'weten (hoe)', hint: 'Snap Alles' }
    ],
    example: { pap: 'Mi ke landa, pero mi no por; mi mester traha.', nl: 'Ik wil zwemmen, maar ik kan niet; ik moet werken.' },
    grammar: ['ke', 'por', 'mester', 'tinku', 'sa']
  },
  {
    id: 'verbinden',
    title: 'I – PERO – PASOBRA',
    emoji: '🔗',
    hook: 'Plus, min, waarom: I = en (+), PERO = maar (–), PASOBRA = want (?).',
    explanation: 'Met deze drie lijm je korte zinnen aan elkaar. De woordvolgorde in beide delen blijft gewoon gelijk.',
    rows: [
      { pap: 'i', nl: 'en', hint: '+ één letter, één lijmstreepje' },
      { pap: 'pero', nl: 'maar', hint: '– PEER, O… máár geen appel' },
      { pap: 'pasobra', nl: 'want / omdat', hint: '? PAS Op, BRAnd!' }
    ],
    example: { pap: 'Mi ke bai, pero mi no por, pasobra mi ta malu.', nl: 'Ik wil gaan, maar ik kan niet, want ik ben ziek.' },
    grammar: ['i', 'pero', 'pasobra']
  },
  {
    id: 'voorzetsels',
    title: 'NA – DI – PA – KU',
    emoji: '📍',
    hook: 'NAvigatie (waar), DIt is van (waarvandaan), PAkje voor (voor wie), KUmpel (met wie).',
    explanation: 'Vier korte voorzetsels doen het meeste werk. Ze staan vóór het woord waar ze bij horen.',
    rows: [
      { pap: 'na', nl: 'in / op / te', hint: 'NAvigatie: waar ben je?' },
      { pap: 'di', nl: 'van / uit', hint: 'DIt is van… / ik kom uit' },
      { pap: 'pa', nl: 'voor / om te', hint: 'PAkje voor jou' },
      { pap: 'ku', nl: 'met / dan', hint: 'KUmpel: samen met' }
    ],
    example: { pap: 'Mi ta di Hulanda, mi ta biba na Kòrsou ku mi famia.', nl: 'Ik kom uit Nederland, ik woon op Curaçao met mijn familie.' },
    grammar: ['na', 'di', 'pa', 'ku']
  },
  {
    id: 'volgorde',
    title: 'Persoon – No – Tijd – Actie',
    emoji: '🧱',
    hook: 'PNTA: "Papia Nooit Te Agressief" → Persoon, No, Tijdwoord, Actie. Mi no a kome.',
    explanation:
      'Een gewone zin bouw je altijd in dezelfde volgorde. No staat direct na de persoon; daarna het tijdwoord (ta of a) of ke/por/mester; dan het werkwoord. Lo staat meestal helemaal vooraan: "Lo mi no bai."',
    rows: [
      { pap: 'mi', nl: 'persoon', hint: 'Wie?' },
      { pap: 'no', nl: 'ontkenning', hint: 'Meteen na de persoon' },
      { pap: 'a / ta / ke', nl: 'tijd of willen/kunnen', hint: 'Wanneer of hoe?' },
      { pap: 'kome', nl: 'werkwoord', hint: 'Verandert nooit' }
    ],
    example: { pap: 'Mi no a kome. Mi no ta kome karni. Mi no por bin.', nl: 'Ik heb niet gegeten. Ik eet geen vlees. Ik kan niet komen.' },
    grammar: ['no', 'pronomen']
  },
  {
    id: 'woordjes',
    title: 'E – UN – NAN – SU',
    emoji: '🏷️',
    hook: 'E = dé/hét, UN = een, -NAN = meer, SU = zijn/haar. Vier woordjes, geen de/het-stress!',
    explanation: 'Er is geen verschil tussen de en het, en het meervoud is altijd hetzelfde achtervoegsel.',
    rows: [
      { pap: 'e kas', nl: 'het huis', hint: 'E = Eén bepaalde' },
      { pap: 'un kas', nl: 'een huis', hint: 'UN = un (Frans)' },
      { pap: 'e kasnan', nl: 'de huizen', hint: '-NAN = zij allemaal' },
      { pap: 'su kas', nl: 'zijn/haar huis', hint: 'SU = Speciale Uitzondering' },
      { pap: 'dos kas', nl: 'twee huizen', hint: 'Getal? Geen -nan!' }
    ],
    example: { pap: 'E yunan ta hunga ku su kachó.', nl: 'De kinderen spelen met zijn/haar hond.' },
    grammar: ['lidwoord', 'nan', 'bezit']
  }
];

/**
 * GOED OF FOUT? – zinnen om te beoordelen.
 * j('id', grammatica, 'zin', 'bedoelde betekenis', goed?, 'uitleg', 'verbetering bij fout')
 */
const j = (
  id: string,
  grammar: GrammarId,
  sentence: string,
  nl: string,
  correct: boolean,
  explanation: string,
  fix?: string,
  extra: Partial<GrammarJudgment> = {}
): GrammarJudgment => ({ id: `gj-${id}`, grammar, sentence, nl, correct, explanation, fix, ...extra });

export const grammarJudgments: GrammarJudgment[] = [
  j('1', 'a', 'Mi ta kome ayera.', 'Ik heb gisteren gegeten.', false, 'Gisteren = verleden tijd → a, niet ta.', 'Mi a kome ayera.'),
  j('2', 'a', 'Ayera mi a traha.', 'Gisteren heb ik gewerkt.', true, 'Verleden tijd met a: klopt.'),
  j('3', 'lo', 'Lo mi bai mañan.', 'Ik ga morgen.', true, 'Toekomst: lo vooraan. Klopt.'),
  j('4', 'lo', 'Mi a bai mañan.', 'Ik ga morgen.', false, 'Mañan (morgen) is toekomst → lo.', 'Lo mi bai mañan.'),
  j('5', 'ke', 'Mi ta ke awa.', 'Ik wil water.', false, 'Na ke hoeft geen ta.', 'Mi ke awa.'),
  j('6', 'ke', 'Mi ke kumpra esaki.', 'Ik wil dit kopen.', true, 'Ke direct vóór het werkwoord: klopt.'),
  j('7', 'tin', 'Mi ta tin hamber.', 'Ik heb honger.', false, 'Tin (hebben) heeft geen ta nodig.', 'Mi tin hamber.'),
  j('8', 'tin', 'Mi tin trinta aña.', 'Ik ben dertig jaar.', true, 'Leeftijd gaat met tin: klopt.'),
  j('9', 'no', 'Mi ta no kome karni.', 'Ik eet geen vlees.', false, 'No staat direct na de persoon, vóór ta.', 'Mi no ta kome karni.'),
  j('10', 'no', 'Mi no a traha.', 'Ik heb niet gewerkt.', true, 'No vóór a: klopt.'),
  j('11', 'nan', 'Mi tin dos rumannan.', 'Ik heb twee broers/zussen.', false, 'Na een getal laat je -nan weg.', 'Mi tin dos ruman.'),
  j('12', 'nan', 'E yunan ta hunga.', 'De kinderen spelen.', true, 'Meervoud met -nan: klopt.'),
  j('13', 'bezit', 'Maria i e mama ta bin.', 'Maria en haar moeder komen.', false, 'Haar = su, niet e.', 'Maria i su mama ta bin.'),
  j('14', 'bezit', 'Nos kas ta serka.', 'Ons huis is dichtbij.', true, 'Ons = nos: klopt.'),
  j('15', 'kon', 'Ken bo yama?', 'Hoe heet je?', false, 'Hoe = kon. Ken = wie.', 'Kon bo yama?'),
  j('16', 'ken', 'Ken a gana?', 'Wie heeft gewonnen?', true, 'Wie = ken: klopt.'),
  j('17', 'kiko', 'Unda bo ke bebe?', 'Wat wil je drinken?', false, 'Wat = kiko. Unda = waar.', 'Kiko bo ke bebe?'),
  j('18', 'mas', 'E outo ta mas karu di e bùs.', 'De auto is duurder dan de bus.', false, 'Dan = ku (mas … ku).', 'E outo ta mas karu ku e bùs.'),
  j('19', 'mas', 'Kòrsou ta mas kayente ku Hulanda.', 'Curaçao is warmer dan Nederland.', true, 'Mas … ku: klopt.'),
  j('20', 'na', 'Mi ta biba di Amsterdam.', 'Ik woon in Amsterdam.', false, 'Wonen ín een plaats = na. Di = van/uit.', 'Mi ta biba na Amsterdam.'),
  j('21', 'di', 'Mi ta di Hulanda.', 'Ik kom uit Nederland.', true, 'Uit = di: klopt.'),
  j('22', 'mester', 'Mi mester ta bai.', 'Ik moet gaan.', false, 'Na mester geen ta.', 'Mi mester bai.'),
  j('23', 'pero', 'Mi ke landa, pasobra e awa ta friu.', 'Ik wil zwemmen, maar het water is koud.', false, 'Een tegenstelling → pero (maar).', 'Mi ke landa, pero e awa ta friu.'),
  j('24', 'pasobra', 'Mi no por bin, pero mi ta malu.', 'Ik kan niet komen, want ik ben ziek.', false, 'Een reden → pasobra (want).', 'Mi no por bin, pasobra mi ta malu.'),
  j('25', 'i', 'Mi mama i mi tata ta na kas.', 'Mijn moeder en vader zijn thuis.', true, 'En = i: klopt.'),
  j('26', 'kaba', 'Mi a kome kaba.', 'Ik heb al gegeten.', true, 'Kaba = al: klopt.'),
  j('27', 'tabata', 'E kuminda a dushi.', 'Het eten was lekker.', false, 'Een toestand in het verleden ("was") → tabata.', 'E kuminda tabata dushi.'),
  j('28', 'tinku', 'Mi tin ku bai.', 'Ik moet gaan.', true, 'Tin ku = moeten: klopt.'),
  j('29', 'ku', 'Mi ta bai pa mi amigu.', 'Ik ga met mijn vriend.', false, 'Met = ku. Pa = voor.', 'Mi ta bai ku mi amigu.'),
  j('30', 'pa', 'Esaki ta pa bo.', 'Dit is voor jou.', true, 'Voor = pa: klopt.'),
  j('31', 'gebiedend', 'Bo bin aki!', 'Kom hier!', false, 'Een opdracht = alleen het kale werkwoord.', 'Bin aki!'),
  j('32', 'gebiedend', 'Ban bai!', 'Laten we gaan!', true, 'Ban = laten we: klopt.'),
  j('33', 'lidwoord', 'E playa ta bunita.', 'Het strand is mooi.', true, 'E = de én het: klopt.'),
  j('34', 'por', 'Mi por purba esaki?', 'Mag ik dit passen?', true, 'Por = mogen/kunnen: klopt.'),
  j('35', 'pronomen', 'Boso ta kontentu?', 'Zijn jullie blij?', true, 'Jullie = boso: klopt.'),
  j('36', 'kuantu', 'Kiko esaki ta kosta?', 'Hoeveel kost dit?', false, 'Hoeveel = kuantu.', 'Kuantu esaki ta kosta?'),
  j('37', 'unda', 'Unda e baño ta?', 'Waar is het toilet?', true, 'Waar = unda: klopt.'),
  j('38', 'ta', 'E laman bunita.', 'De zee is mooi.', false, '"Is" = ta; die mag je niet weglaten.', 'E laman ta bunita.')  ,
  // zinsbouw
  j('39', 'volgorde', 'Ayera a mi kumpra pan.', 'Gisteren heb ik brood gekocht.', false, 'Geen omdraaiing: persoon blijft vóór a.', 'Ayera mi a kumpra pan.'),
  j('40', 'volgorde', 'Mi ta kome piská na playa.', 'Ik eet vis op het strand.', true, 'Wie – doet – wat – waar: klopt.'),
  j('41', 'volgorde', 'Mi ta na playa piská kome.', 'Ik eet vis op het strand.', false, 'Werkwoord niet naar achteren: wie – doet – wat – waar.', 'Mi ta kome piská na playa.'),
  j('42', 'vraagzin', 'Ta bo kansá?', 'Ben je moe?', false, 'Niet omdraaien: zelfde zin + vraagteken.', 'Bo ta kansá?'),
  j('43', 'vraagzin', 'Bo tin hamber?', 'Heb je honger?', true, 'Vraag zonder omdraaien: klopt.'),
  j('44', 'bijvnw', 'Mi ke un friu serbes.', 'Ik wil een koud biertje.', false, 'Bijvoeglijk naamwoord áchter het woord.', 'Mi ke un serbes friu.'),
  j('45', 'bijvnw', 'Nan tin un kas grandi.', 'Zij hebben een groot huis.', true, 'Ding + hoe het is: klopt.'),
  j('46', 'aanwijzend', 'Mi ke e kas esaki.', 'Ik wil dit huis.', false, 'Bij een woord: e … aki (sandwich).', 'Mi ke e kas aki.'),
  j('47', 'aanwijzend', 'Esei ta karu.', 'Dat is duur.', true, 'Dat = esei: klopt.'),
  j('48', 'tijdwoord', 'Mañan mi a bai playa.', 'Morgen ga ik naar het strand.', false, 'Mañan hoort bij lo.', 'Mañan lo mi bai playa.'),
  j('49', 'tijdwoord', 'Ayera mi a traha.', 'Gisteren heb ik gewerkt.', true, 'Ayera + a: klopt.'),
  j('50', 'kuzin', 'Mi sa ku bo ta kansá.', 'Ik weet dat je moe bent.', true, 'Dat = ku, normale volgorde: klopt.'),
  j('51', 'kuzin', 'E hende ken ta biba aki ta mi amigu.', 'De persoon die hier woont is mijn vriend.', false, '"Die" in een bijzin = ku. Ken is alleen een vraagwoord (wie?).', 'E hende ku ta biba aki ta mi amigu.'),
  j('52', 'si', 'Si bo ke, nos por bai.', 'Als je wilt, kunnen we gaan.', true, 'Si = als, daarna persoon eerst: klopt.'),
  j('53', 'si', 'Si bo ke, por nos bai.', 'Als je wilt, kunnen we gaan.', false, 'Na de komma niet omdraaien: persoon eerst.', 'Si bo ke, nos por bai.'),
  j('54', 'ora', 'Ora mi ta kansá, mi ta drumi.', 'Als ik moe ben, ga ik slapen.', true, 'Ora = wanneer: klopt.'),
  j('55', 'nada', 'Mi tin nada.', 'Ik heb niets.', false, 'No blijft erbij: dubbele ontkenning.', 'Mi no tin nada.'),
  j('56', 'nada', 'Mi no ta bebe serbes nunka.', 'Ik drink nooit bier.', true, 'No … nunka: klopt.'),
  j('57', 'tambe', 'Mi no sa tambe.', 'Ik weet het ook niet.', false, 'Ook niet = tampoko.', 'Mi no sa tampoko.'),
  j('58', 'tambe', 'Ami tambe!', 'Ik ook!', true, 'Ik ook = ami tambe: klopt.')
];

/**
 * ZIN OMBOUWEN – pas de zin aan volgens de opdracht.
 * t('id', grammatica, 'opdracht', 'startzin', ['goede antwoorden'], 'betekenis')
 */
const t = (
  id: string,
  grammar: GrammarId,
  instruction: string,
  from: string,
  answers: string[],
  nl: string,
  extra: Partial<GrammarTransform> = {}
): GrammarTransform => ({ id: `gt-${id}`, grammar, instruction, from, answers, nl, ...extra });

export const grammarTransforms: GrammarTransform[] = [
  t('1', 'a', 'Zet in de verleden tijd', 'Mi ta kome.', ['Mi a kome.'], 'Ik heb gegeten.'),
  t('2', 'lo', 'Zet in de toekomst', 'Mi ta kome.', ['Lo mi kome.', 'Mi lo kome.'], 'Ik zal eten.'),
  t('3', 'no', 'Maak ontkennend', 'Mi ta kome karni.', ['Mi no ta kome karni.'], 'Ik eet geen vlees.'),
  t('4', 'no', 'Maak ontkennend', 'Mi a traha.', ['Mi no a traha.'], 'Ik heb niet gewerkt.'),
  t('5', 'nan', 'Zet in het meervoud', 'E kas ta bunita.', ['E kasnan ta bunita.'], 'De huizen zijn mooi.'),
  t('6', 'unda', 'Vraag waar het is', 'E playa ta aki.', ['Unda e playa ta?'], 'Waar is het strand?'),
  t('7', 'bezit', 'Maak er "haar huis" van', 'Mi kas ta grandi.', ['Su kas ta grandi.'], 'Haar huis is groot.'),
  t('8', 'tabata', 'Zet in de verleden tijd (was)', 'Mi ta kansá.', ['Mi tabata kansá.'], 'Ik was moe.'),
  t('9', 'ke', 'Zeg dat je het wílt', 'Mi ta kome.', ['Mi ke kome.'], 'Ik wil eten.'),
  t('10', 'mester', 'Zeg dat je het móet', 'Mi ta bai.', ['Mi mester bai.', 'Mi tin ku bai.'], 'Ik moet gaan.'),
  t('11', 'por', 'Zeg dat je het kúnt', 'Mi ta landa.', ['Mi por landa.'], 'Ik kan zwemmen.'),
  t('12', 'gebiedend', 'Maak er een opdracht van', 'Bo ta bin aki.', ['Bin aki!', 'Bin aki.'], 'Kom hier!'),
  t('13', 'mas', 'Zeg dat het duurder is dan de bus', 'E outo ta karu.', ['E outo ta mas karu ku e bùs.'], 'De auto is duurder dan de bus.'),
  t('14', 'kaba', 'Zeg dat je het al gedaan hebt', 'Mi a kome.', ['Mi a kome kaba.'], 'Ik heb al gegeten.'),
  t('15', 'pronomen', 'Vervang "mi" door "wij"', 'Mi ta bai playa.', ['Nos ta bai playa.'], 'Wij gaan naar het strand.'),
  t('16', 'pronomen', 'Vervang "bo" door "jullie"', 'Bo ta kontentu?', ['Boso ta kontentu?'], 'Zijn jullie blij?'),
  t('17', 'lidwoord', 'Maak van "het" "een"', 'Mi tin e outo.', ['Mi tin un outo.'], 'Ik heb een auto.'),
  t('18', 'tinku', 'Gebruik tin ku in plaats van mester', 'Mi mester traha.', ['Mi tin ku traha.'], 'Ik moet werken.'),
  t('19', 'kiko', 'Vraag wát hij doet', 'E ta traha.', ['Kiko e ta hasi?'], 'Wat doet hij?'),
  t('20', 'kon', 'Vraag hoe het eten was', 'E kuminda tabata dushi.', ['Kon e kuminda tabata?'], 'Hoe was het eten?'),
  t('21', 'ku', 'Zeg dat je mét je vriend gaat', 'Mi ta bai.', ['Mi ta bai ku mi amigu.'], 'Ik ga met mijn vriend.'),
  t('22', 'gebiedend', 'Verbied het (ga niet!)', 'Bai!', ['No bai!', 'No bai.'], 'Ga niet!'),
  t('23', 'a', 'Zet in de verleden tijd', 'Nos ta bai playa.', ['Nos a bai playa.'], 'Wij zijn naar het strand gegaan.'),
  t('24', 'lo', 'Zet in de toekomst', 'Nan ta bin.', ['Lo nan bin.', 'Nan lo bin.'], 'Zij zullen komen.')  ,
  // zinsbouw: zinnen uitbreiden
  t('25', 'volgorde', 'Voeg toe: op het strand (na playa)', 'Mi ta kome piská.', ['Mi ta kome piská na playa.'], 'Ik eet vis op het strand.'),
  t('26', 'volgorde', 'Begin met "Ayera"', 'Mi a kumpra pan.', ['Ayera mi a kumpra pan.'], 'Gisteren heb ik brood gekocht.'),
  t('27', 'vraagzin', 'Maak er een ja/nee-vraag van', 'Bo ta kansá.', ['Bo ta kansá?'], 'Ben je moe?'),
  t('28', 'vraagzin', 'Vraag wát hij eet', 'E ta kome piská.', ['Kiko e ta kome?'], 'Wat eet hij?'),
  t('29', 'bijvnw', 'Voeg "koud" (friu) toe', 'Mi ke un serbes.', ['Mi ke un serbes friu.'], 'Ik wil een koud biertje.'),
  t('30', 'aanwijzend', 'Maak er "dit huis" van', 'E kas ta grandi.', ['E kas aki ta grandi.'], 'Dit huis is groot.'),
  t('31', 'tijdwoord', 'Zeg dat het morgen gebeurt (begin met Mañan)', 'Mi ta bai playa.', ['Mañan lo mi bai playa.', 'Mañan mi lo bai playa.'], 'Morgen ga ik naar het strand.'),
  t('32', 'kuzin', 'Begin met "Mi sa ku"', 'Bo ta kansá.', ['Mi sa ku bo ta kansá.'], 'Ik weet dat je moe bent.'),
  t('33', 'si', 'Maak er een als-zin van: als je wilt, …', 'Nos por bai.', ['Si bo ke, nos por bai.'], 'Als je wilt, kunnen we gaan.'),
  t('34', 'nada', 'Zeg dat je níets hebt', 'Mi tin plaka.', ['Mi no tin nada.'], 'Ik heb niets.'),
  t('35', 'nada', 'Zeg dat je het nóóit doet', 'Mi ta bebe serbes.', ['Mi no ta bebe serbes nunka.', 'Mi nunka ta bebe serbes.'], 'Ik drink nooit bier.', { review: true }),
  t('36', 'tambe', 'Zeg dat jij het óók wilt', 'Mi ke un serbes.', ['Mi ke un serbes tambe.', 'Mi tambe ke un serbes.'], 'Ik wil ook een biertje.')
];

export const grammarJudgmentById = Object.fromEntries(grammarJudgments.map((x) => [x.id, x])) as Record<string, GrammarJudgment>;
export const grammarTransformById = Object.fromEntries(grammarTransforms.map((x) => [x.id, x])) as Record<string, GrammarTransform>;

/** Kleuren en uitleg van de blokken in de bouwtekening. */
export const slotInfo: Record<SlotRole, { label: string; question: string; color: string }> = {
  vraag: { label: 'Vraagwoord', question: 'wat? waar?', color: 'bg-fuchsia-100 text-fuchsia-900 ring-fuchsia-300' },
  wanneer: { label: 'Wanneer', question: 'wanneer?', color: 'bg-indigo-100 text-indigo-900 ring-indigo-300' },
  wie: { label: 'Wie', question: 'wie?', color: 'bg-sky-100 text-sky-900 ring-sky-300' },
  niet: { label: 'No', question: 'niet', color: 'bg-rose-100 text-rose-900 ring-rose-300' },
  tijd: { label: 'Tijd / hulpwoord', question: 'ta, a, lo, ke…', color: 'bg-amber-100 text-amber-900 ring-amber-300' },
  doet: { label: 'Doet', question: 'werkwoord', color: 'bg-lagoon-100 text-lagoon-900 ring-lagoon-300' },
  wat: { label: 'Wat', question: 'wat?', color: 'bg-emerald-100 text-emerald-900 ring-emerald-300' },
  hoe: { label: 'Hoe', question: 'hoe is het?', color: 'bg-lime-100 text-lime-900 ring-lime-300' },
  metwie: { label: 'Met wie', question: 'met wie?', color: 'bg-violet-100 text-violet-900 ring-violet-300' },
  waar: { label: 'Waar', question: 'waar?', color: 'bg-cyan-100 text-cyan-900 ring-cyan-300' },
  verbind: { label: 'Verbinden', question: 'i, pero, ku, si…', color: 'bg-slate-200 text-slate-800 ring-slate-300' }
};

/** De vaste volgorde van de bouwtekening (zonder vraag/verbind). */
export const blueprint: SlotRole[] = ['wanneer', 'wie', 'niet', 'tijd', 'doet', 'wat', 'waar', 'metwie', 'wanneer'];

const P = (text: string, role: SlotRole) => ({ text, role });
const b = (id: string, nl: string, grammar: GrammarId[], parts: { text: string; role: SlotRole }[], extra: Partial<BlockSentence> = {}): BlockSentence => ({
  id: `zb-${id}`,
  nl,
  grammar,
  parts,
  ...extra
});

/**
 * ZINNEN MET BLOKKEN – iedere zin in delen met hun rol.
 * Gebruikt voor de bouwstappen op de Zinsbouw-pagina en de oefening "Bouw de zin met blokken".
 */
export const blockSentences: BlockSentence[] = [
  b('1', 'Ik eet.', ['volgorde', 'ta'], [P('Mi', 'wie'), P('ta', 'tijd'), P('kome', 'doet')]),
  b('2', 'Ik eet vis.', ['volgorde', 'ta'], [P('Mi', 'wie'), P('ta', 'tijd'), P('kome', 'doet'), P('piská', 'wat')]),
  b('3', 'Ik eet geen vis.', ['volgorde', 'ta', 'no'], [P('Mi', 'wie'), P('no', 'niet'), P('ta', 'tijd'), P('kome', 'doet'), P('piská', 'wat')]),
  b('4', 'Ik eet geen vis op het strand.', ['volgorde', 'ta', 'no', 'na'], [P('Mi', 'wie'), P('no', 'niet'), P('ta', 'tijd'), P('kome', 'doet'), P('piská', 'wat'), P('na playa', 'waar')]),
  b('5', 'Gisteren heb ik vis gegeten op het strand.', ['volgorde', 'a', 'na', 'tijdwoord'], [P('Ayera', 'wanneer'), P('mi', 'wie'), P('a', 'tijd'), P('kome', 'doet'), P('piská', 'wat'), P('na playa', 'waar')]),
  b('6', 'Morgen eet ik vis op het strand met mijn familie.', ['volgorde', 'lo', 'ku', 'na', 'tijdwoord'], [P('Mañan', 'wanneer'), P('lo', 'tijd'), P('mi', 'wie'), P('kome', 'doet'), P('piská', 'wat'), P('na playa', 'waar'), P('ku mi famia', 'metwie')]),
  b('7', 'Wat eet je op het strand?', ['kiko', 'ta', 'na', 'vraagzin'], [P('Kiko', 'vraag'), P('bo', 'wie'), P('ta', 'tijd'), P('kome', 'doet'), P('na playa', 'waar')]),
  b('8', 'Ik eet geen vis, maar ik eet kip.', ['ta', 'no', 'pero'], [P('Mi', 'wie'), P('no', 'niet'), P('ta', 'tijd'), P('kome', 'doet'), P('piská,', 'wat'), P('pero', 'verbind'), P('mi', 'wie'), P('ta', 'tijd'), P('kome', 'doet'), P('galiña', 'wat')]),
  b('9', 'Ik wil vandaag naar het strand gaan.', ['volgorde', 'ke', 'tijdwoord'], [P('Mi', 'wie'), P('ke', 'tijd'), P('bai', 'doet'), P('playa', 'waar'), P('awe', 'wanneer')]),
  b('10', 'Wij zijn gisteren met onze vrienden naar Punda gegaan.', ['volgorde', 'a', 'ku', 'pronomen', 'tijdwoord'], [P('Nos', 'wie'), P('a', 'tijd'), P('bai', 'doet'), P('Punda', 'waar'), P('ku nos amigunan', 'metwie'), P('ayera', 'wanneer')]),
  b('11', 'Ik kan niet komen, want ik ben ziek.', ['por', 'no', 'pasobra', 'ta'], [P('Mi', 'wie'), P('no', 'niet'), P('por', 'tijd'), P('bin,', 'doet'), P('pasobra', 'verbind'), P('mi', 'wie'), P('ta', 'tijd'), P('malu', 'hoe')]),
  b('12', 'Het huis is groot.', ['ta', 'lidwoord'], [P('E kas', 'wie'), P('ta', 'tijd'), P('grandi', 'hoe')]),
  b('13', 'Ik wil een koud biertje.', ['ke', 'bijvnw', 'lidwoord'], [P('Mi', 'wie'), P('ke', 'tijd'), P('un serbes friu', 'wat')]),
  b('14', 'Heb je honger?', ['tin', 'vraagzin'], [P('Bo', 'wie'), P('tin', 'doet'), P('hamber?', 'wat')]),
  b('15', 'Ik weet dat je moe bent.', ['sa', 'kuzin', 'ta'], [P('Mi', 'wie'), P('sa', 'doet'), P('ku', 'verbind'), P('bo', 'wie'), P('ta', 'tijd'), P('kansá', 'hoe')]),
  b('16', 'Als je wilt, kunnen we morgen gaan.', ['si', 'ke', 'por', 'tijdwoord'], [P('Si', 'verbind'), P('bo', 'wie'), P('ke,', 'doet'), P('nos', 'wie'), P('por', 'tijd'), P('bai', 'doet'), P('mañan', 'wanneer')]),
  b('17', 'Ik heb niets gegeten.', ['a', 'nada'], [P('Mi', 'wie'), P('no', 'niet'), P('a', 'tijd'), P('kome', 'doet'), P('nada', 'wat')]),
  b('18', 'Waar woon je?', ['unda', 'ta'], [P('Unda', 'vraag'), P('bo', 'wie'), P('ta', 'tijd'), P('biba?', 'doet')]),
  b('19', 'Morgen ga ik niet werken.', ['lo', 'no', 'tijdwoord'], [P('Mañan', 'wanneer'), P('lo', 'tijd'), P('mi', 'wie'), P('no', 'niet'), P('traha', 'doet')], { review: true, note: 'Plaats van no na lo: "Mañan lo mi no traha" – laten controleren.' }),
  b('20', 'Toen ik klein was, woonde ik in Nederland.', ['ora', 'tabata', 'na'], [P('Ora', 'verbind'), P('mi', 'wie'), P('tabata', 'tijd'), P('chikí,', 'hoe'), P('mi', 'wie'), P('tabata', 'tijd'), P('biba', 'doet'), P('na Hulanda', 'waar')]),
  b('21', 'Ik ga vandaag met mijn vriend naar het strand.', ['volgorde', 'ta', 'ku', 'tijdwoord'], [P('Awe', 'wanneer'), P('mi', 'wie'), P('ta', 'tijd'), P('bai', 'doet'), P('playa', 'waar'), P('ku mi amigu', 'metwie')]),
  b('22', 'Ik wil ook een koffie.', ['ke', 'tambe', 'lidwoord'], [P('Mi', 'wie'), P('ke', 'tijd'), P('un kòfi', 'wat'), P('tambe', 'hoe')])
];

/** De stappen op de Zinsbouw-pagina: een zin die blok voor blok groeit. */
export const buildSteps: { block: string; title: string; tip: string }[] = [
  { block: 'zb-1', title: 'Start: wie + tijdwoordje + werkwoord', tip: 'De kleinste zin. Het werkwoord kome verandert nooit.' },
  { block: 'zb-2', title: 'Voeg toe: wát', tip: 'Wat je eet komt direct na het werkwoord.' },
  { block: 'zb-3', title: 'Ontkennen: no', tip: 'No staat altijd direct na de persoon.' },
  { block: 'zb-4', title: 'Voeg toe: wáár', tip: 'Waar komt na wat: na playa.' },
  { block: 'zb-5', title: 'Andere tijd: wanneer + a', tip: 'Ayera vooraan, persoon blijft vóór het werkwoord (geen omdraaiing).' },
  { block: 'zb-6', title: 'Volle zin: wanneer – wie – doet – wat – waar – met wie', tip: 'Lo staat vooraan. Met wie (ku …) sluit achteraan aan.' },
  { block: 'zb-7', title: 'Vraag maken', tip: 'Vraagwoord vooraan, de rest blijft precies gelijk.' },
  { block: 'zb-8', title: 'Twee zinnen verbinden', tip: 'Met pero, i, pasobra of ku plak je twee gewone zinnen aan elkaar.' }
];

export const blockSentenceById = Object.fromEntries(blockSentences.map((x) => [x.id, x])) as Record<string, BlockSentence>;
