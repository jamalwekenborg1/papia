import type { Conversation, DialogueLine } from './types';

/**
 * PRAKTISCHE GESPREKKEN
 * l('Spreker', 'Papiamentu', 'Nederlands', { review?: true, note?, audio? })
 * Voeg per regel optioneel audio toe, of één MP3 voor het hele gesprek (audio op gesprek-niveau).
 */
const l = (speaker: string, pap: string, nl: string, extra: Partial<DialogueLine> = {}): DialogueLine => ({
  speaker,
  pap,
  nl,
  ...extra
});
const CHECK = { review: true };

export const conversations: Conversation[] = [
  {
    id: 'c-kennismaking',
    title: 'Kennismaken op het strand',
    situation: 'Je ontmoet iemand op het strand van Mambo Beach.',
    category: 'kennismaken',
    emoji: '👋',
    lines: [
      l('Maria', 'Bon dia! Kon ta bai?', 'Goedemorgen! Hoe gaat het?'),
      l('Jij', 'Bon dia! Mi ta bon, danki. I bo?', 'Goedemorgen! Goed, dank je. En met jou?'),
      l('Maria', 'Mi ta bon tambe. Kon bo yama?', 'Met mij ook goed. Hoe heet je?'),
      l('Jij', 'Mi yama Tom. Di unda bo ta?', 'Ik heet Tom. Waar kom jij vandaan?'),
      l('Maria', 'Mi ta di Kòrsou. I bo?', 'Ik kom van Curaçao. En jij?'),
      l('Jij', 'Mi ta di Hulanda. Mi ta siña Papiamentu.', 'Ik kom uit Nederland. Ik leer Papiamentu.'),
      l('Maria', 'Bo ta papia masha bon!', 'Je praat heel goed!'),
      l('Jij', 'Masha danki! Ayó!', 'Heel erg bedankt! Doei!')
    ]
  },
  {
    id: 'c-bestellen',
    title: 'Bestellen in een restaurant',
    situation: 'Je zit aan tafel en wilt eten bestellen.',
    category: 'restaurant',
    emoji: '🍽️',
    lines: [
      l('Ober', 'Bon tardi, bon biní!', 'Goedemiddag, welkom!'),
      l('Jij', 'Bon tardi. Un mesa pa dos, por fabor.', 'Goedemiddag. Een tafel voor twee, alstublieft.'),
      l('Ober', 'Si, kla. Kiko boso ke bebe?', 'Ja, prima. Wat willen jullie drinken?', { ...CHECK, note: '"kla" in deze betekenis controleren.' }),
      l('Jij', 'Nos ke dos serbes i un awa.', 'Wij willen twee bier en een water.'),
      l('Ober', 'I kiko boso ke kome?', 'En wat willen jullie eten?'),
      l('Jij', 'Kiko bo ta rekomendá?', 'Wat raad je aan?', CHECK),
      l('Ober', 'E piská ta masha dushi awe.', 'De vis is vandaag heel lekker.'),
      l('Jij', 'Bon, mi ke e piská ku funchi.', 'Goed, ik wil de vis met funchi.')
    ]
  },
  {
    id: 'c-rekening',
    title: 'De rekening betalen',
    situation: 'Na het eten wil je afrekenen.',
    category: 'restaurant',
    emoji: '🧾',
    lines: [
      l('Jij', 'E kuenta, por fabor.', 'De rekening, alstublieft.'),
      l('Ober', 'Si. E kuminda tabata bon?', 'Ja. Was het eten goed?'),
      l('Jij', 'Si, e tabata masha dushi!', 'Ja, het was heel lekker!'),
      l('Jij', 'Mi por paga ku karchi?', 'Kan ik met de kaart betalen?', CHECK),
      l('Ober', 'Si, bo por.', 'Ja, dat kan.'),
      l('Jij', 'Masha danki. Pasa un bon dia!', 'Heel erg bedankt. Fijne dag!')
    ]
  },
  {
    id: 'c-koffie',
    title: 'Koffie en pastechi bestellen',
    situation: 'Je haalt ontbijt bij een snack.',
    category: 'eten',
    emoji: '☕',
    lines: [
      l('Verkoper', 'Bon dia! Kiko bo ke?', 'Goedemorgen! Wat wil je?'),
      l('Jij', 'Bon dia. Mi ke un kòfi ku lechi, por fabor.', 'Goedemorgen. Ik wil een koffie met melk, alstublieft.'),
      l('Verkoper', 'Bo ke suku?', 'Wil je suiker?'),
      l('Jij', 'No, danki. I dos pastechi di keshi.', 'Nee, dank je. En twee kaaspastechi.'),
      l('Verkoper', 'Bon. Algu mas?', 'Goed. Nog iets?', CHECK),
      l('Jij', 'No, ta esei so. Kuantu e ta kosta?', 'Nee, dat is alles. Hoeveel kost het?', CHECK),
      l('Verkoper', 'Shete florin.', 'Zeven gulden.', { ...CHECK, note: 'Valuta: Antilliaanse gulden (florin). Bedrag is een voorbeeld.' })
    ]
  },
  {
    id: 'c-markt',
    title: 'Fruit kopen op de markt',
    situation: 'Je koopt fruit op de drijvende markt in Punda.',
    category: 'winkelen',
    emoji: '🍉',
    lines: [
      l('Jij', 'Bon dia. Kuantu esaki ta kosta?', 'Goedemorgen. Hoeveel kost dit?'),
      l('Verkoper', 'Dos florin.', 'Twee gulden.'),
      l('Jij', 'E ta barata! Mi ke tres.', 'Dat is goedkoop! Ik wil er drie.'),
      l('Verkoper', 'Bo tin set? Tin awa di kokos tambe.', 'Heb je dorst? Er is ook kokoswater.', CHECK),
      l('Jij', 'Si, mi tin set. Mi ke un.', 'Ja, ik heb dorst. Ik wil er één.'),
      l('Verkoper', 'Masha danki. Ayó!', 'Heel erg bedankt. Dag!')
    ]
  },
  {
    id: 'c-kleding',
    title: 'Kleding kopen',
    situation: 'Je zoekt schoenen in een winkel.',
    category: 'winkelen',
    emoji: '👟',
    lines: [
      l('Verkoper', 'Bon tardi. Mi por yuda bo?', 'Goedemiddag. Kan ik je helpen?'),
      l('Jij', 'Si, mi ta buska sapatu.', 'Ja, ik zoek schoenen.'),
      l('Verkoper', 'Bo ke esakinan?', 'Wil je deze?', CHECK),
      l('Jij', 'Mi por purba esaki?', 'Mag ik deze passen?'),
      l('Verkoper', 'Si, kla.', 'Ja, natuurlijk.', CHECK),
      l('Jij', 'Kuantu e ta kosta?', 'Hoeveel kost het?'),
      l('Verkoper', 'Shetenta florin.', 'Zeventig gulden.', CHECK),
      l('Jij', 'E ta muchu karu. Mi ta wak so, danki.', 'Het is te duur. Ik kijk alleen even, dank je.', CHECK)
    ]
  },
  {
    id: 'c-weg',
    title: 'De weg vragen naar het strand',
    situation: 'Je zoekt het strand en vraagt iemand op straat.',
    category: 'vakantie',
    emoji: '🧭',
    lines: [
      l('Jij', 'Despensa. Unda e playa ta?', 'Pardon. Waar is het strand?', CHECK),
      l('Voorbijganger', 'E playa ta aya, banda di e hotèl.', 'Het strand is daar, naast het hotel.', CHECK),
      l('Jij', 'E ta leu?', 'Is het ver?'),
      l('Voorbijganger', 'No, e no ta leu. Sinku minüt kana.', 'Nee, het is niet ver. Vijf minuten lopen.', CHECK),
      l('Jij', 'Masha danki!', 'Heel erg bedankt!'),
      l('Voorbijganger', 'Di nada. Pasa un bon dia na playa!', 'Graag gedaan. Fijne dag op het strand!')
    ]
  },
  {
    id: 'c-taxi',
    title: 'Een taxi nemen',
    situation: 'Je neemt een taxi van het vliegveld naar je hotel.',
    category: 'vakantie',
    emoji: '🚕',
    lines: [
      l('Chauffeur', 'Bon nochi! Unda bo ke bai?', 'Goedenavond! Waar wil je heen?'),
      l('Jij', 'Mi ke bai na hotèl, den Punda.', 'Ik wil naar het hotel, in Punda.', CHECK),
      l('Chauffeur', 'Bon. Bo a yega awe?', 'Goed. Ben je vandaag aangekomen?'),
      l('Jij', 'Si, mi a yega awe. Mi ta di vakashon.', 'Ja, ik ben vandaag aangekomen. Ik ben op vakantie.', CHECK),
      l('Chauffeur', 'Bon biní na Kòrsou!', 'Welkom op Curaçao!'),
      l('Jij', 'Danki! Kuantu e ta kosta?', 'Dank je! Hoeveel kost het?')
    ]
  },
  {
    id: 'c-hotel',
    title: 'Inchecken in het hotel',
    situation: 'Je komt aan bij de receptie.',
    category: 'vakantie',
    emoji: '🏨',
    lines: [
      l('Receptie', 'Bon tardi, bon biní!', 'Goedemiddag, welkom!'),
      l('Jij', 'Bon tardi. Mi yama Sanne de Vries. Mi tin un kamber.', 'Goedemiddag. Ik heet Sanne de Vries. Ik heb een kamer.', { ...CHECK, note: '"kamber" (kamer) en formulering reservering controleren.' }),
      l('Receptie', 'Si, mi ta mira. Pa shete dia?', 'Ja, ik zie het. Voor zeven dagen?', CHECK),
      l('Jij', 'Si. Unda e playa ta?', 'Ja. Waar is het strand?'),
      l('Receptie', 'E playa ta aki banda.', 'Het strand is hier vlakbij.', CHECK),
      l('Jij', 'Masha danki!', 'Heel erg bedankt!')
    ]
  },
  {
    id: 'c-voetbal',
    title: 'Praten over voetbal',
    situation: 'Je kijkt met een vriend een wedstrijd van Curaçao.',
    category: 'voetbal',
    emoji: '⚽',
    lines: [
      l('Ricky', 'Bo ta wak e wega?', 'Kijk jij de wedstrijd?'),
      l('Jij', 'Si! Ken ta hunga awe?', 'Ja! Wie speelt er vandaag?'),
      l('Ricky', 'Kòrsou ta hunga. E wega ta bon!', 'Curaçao speelt. De wedstrijd is goed!'),
      l('Jij', 'Ken a hasi e gol?', 'Wie heeft het doelpunt gemaakt?', CHECK),
      l('Ricky', 'E hungadó number dies.', 'Speler nummer tien.', CHECK),
      l('Jij', 'Kòrsou a gana!', 'Curaçao heeft gewonnen!'),
      l('Ricky', 'Si! Mañan nos ta hunga futbòl tambe?', 'Ja! Spelen wij morgen ook voetbal?')
    ]
  },
  {
    id: 'c-auto',
    title: 'Een auto huren',
    situation: 'Je wilt een auto huren voor een paar dagen.',
    category: 'vakantie',
    emoji: '🚗',
    lines: [
      l('Jij', 'Bon dia. Mi ke hür un outo.', 'Goedemorgen. Ik wil een auto huren.', CHECK),
      l('Medewerker', 'Pa kuantu dia?', 'Voor hoeveel dagen?'),
      l('Jij', 'Pa tres dia, por fabor.', 'Voor drie dagen, alstublieft.'),
      l('Medewerker', 'Bon. Bo tin bo reibewijs?', 'Goed. Heb je je rijbewijs?', { ...CHECK, note: 'Woord voor rijbewijs controleren.' }),
      l('Jij', 'Si, mi tin. Kuantu e ta kosta?', 'Ja, die heb ik. Hoeveel kost het?'),
      l('Medewerker', 'Mi por mustra bo.', 'Ik kan het je laten zien.', CHECK)
    ]
  },
  {
    id: 'c-supermarkt',
    title: 'Boodschappen doen',
    situation: 'Je doet boodschappen voor het ontbijt.',
    category: 'winkelen',
    emoji: '🛒',
    lines: [
      l('Jij', 'Bon dia. Bo tin pan?', 'Goedemorgen. Heb je brood?'),
      l('Medewerker', 'Si, tin pan aki.', 'Ja, er is hier brood.'),
      l('Jij', 'Mi mester kumpra pan i lechi.', 'Ik moet brood en melk kopen.'),
      l('Medewerker', 'E lechi ta aya.', 'De melk is daar.'),
      l('Jij', 'Danki. Mi por paga ku karchi?', 'Dank je. Kan ik met de kaart betalen?', CHECK),
      l('Medewerker', 'Si, bo por.', 'Ja, dat kan.')
    ]
  },
  {
    id: 'c-plannen',
    title: 'Plannen voor morgen',
    situation: 'Je bespreekt met een vriendin wat jullie morgen gaan doen.',
    category: 'tijd',
    emoji: '📅',
    lines: [
      l('Lisa', 'Kiko lo bo hasi mañan?', 'Wat ga je morgen doen?'),
      l('Jij', 'Lo mi bai playa. I bo?', 'Ik ga naar het strand. En jij?'),
      l('Lisa', 'Mi mester traha, pero despues mi por bin.', 'Ik moet werken, maar daarna kan ik komen.'),
      l('Jij', 'Bon! Lo nos bai sambuyá.', 'Goed! We gaan duiken.'),
      l('Lisa', 'Mi no por landa bon...', 'Ik kan niet goed zwemmen...'),
      l('Jij', 'No ta nada. Nos ta bai huntu.', 'Geeft niks. We gaan samen.', CHECK)
    ]
  },
  {
    id: 'c-gisteren',
    title: 'Wat heb je gisteren gedaan?',
    situation: 'Een collega vraagt naar je dag van gisteren.',
    category: 'tijd',
    emoji: '🗓️',
    lines: [
      l('Collega', 'Kiko bo a hasi ayera?', 'Wat heb je gisteren gedaan?'),
      l('Jij', 'Ayera mi a bai playa i mi a landa.', 'Gisteren ben ik naar het strand gegaan en heb ik gezwommen.'),
      l('Collega', 'E awa tabata friu?', 'Was het water koud?'),
      l('Jij', 'No, e tabata dushi!', 'Nee, het was heerlijk!'),
      l('Collega', 'I awe?', 'En vandaag?'),
      l('Jij', 'Awe mi ta traha, pasobra mi mester.', 'Vandaag werk ik, want het moet.', CHECK)
    ]
  },
  {
    id: 'c-ziek',
    title: 'Je voelt je niet lekker',
    situation: 'Je zegt een afspraak af omdat je ziek bent.',
    category: 'dagelijks',
    emoji: '🤒',
    lines: [
      l('Vriend', 'Kon ta bai? Bo ta bin awe?', 'Hoe gaat het? Kom je vandaag?'),
      l('Jij', 'No, mi no por bin, pasobra mi ta malu.', 'Nee, ik kan niet komen, want ik ben ziek.'),
      l('Vriend', 'Ai, mi ta sinti. Bo mester drumi.', 'Ach, wat vervelend. Je moet slapen.', CHECK),
      l('Jij', 'Si, mi ta kansá.', 'Ja, ik ben moe.'),
      l('Vriend', 'Bo mester bebe hopi awa.', 'Je moet veel water drinken.'),
      l('Jij', 'Danki. Te mañan!', 'Dank je. Tot morgen!')
    ]
  },
  {
    id: 'c-afscheid',
    title: 'Afscheid nemen',
    situation: 'Je laatste dag op Curaçao.',
    category: 'kennismaken',
    emoji: '✈️',
    lines: [
      l('Maria', 'Ki ora bo ta bai?', 'Hoe laat ga je weg?'),
      l('Jij', 'Mañan mainta. Mi mester bai aeropuerto.', 'Morgenochtend. Ik moet naar het vliegveld.', CHECK),
      l('Maria', 'Bo vakashon tabata bon?', 'Was je vakantie goed?', CHECK),
      l('Jij', 'Si, masha bon! Kòrsou ta masha bunita.', 'Ja, heel goed! Curaçao is heel mooi.'),
      l('Maria', 'Lo bo bolbe?', 'Kom je terug?', CHECK),
      l('Jij', 'Si, lo mi bolbe bin! Ayó!', 'Ja, ik kom terug! Doei!', CHECK)
    ]
  },

  // ── Basisgesprekken (gespreksbasis) ─────────────────────
  {
    id: 'c-straat',
    title: 'Iemand begroeten op straat',
    situation: 'Je komt je buurvrouw tegen.',
    category: 'kennismaken',
    emoji: '🙋',
    lines: [
      l('Buurvrouw', 'Bon dia! Kon ta bai?', 'Goedemorgen! Hoe gaat het?'),
      l('Jij', 'Bon dia! Mi ta bon, danki. I bo?', 'Goedemorgen! Goed, dank je. En met jou?'),
      l('Buurvrouw', 'Mi ta bon tambe. Kiko bo ta hasi awe?', 'Met mij ook goed. Wat ga je vandaag doen?'),
      l('Jij', 'Mi ta bai playa.', 'Ik ga naar het strand.'),
      l('Buurvrouw', 'Dushi! Pasa un bon dia!', 'Heerlijk! Fijne dag!'),
      l('Jij', 'Danki, bo tambe! Ayó!', 'Dank je, jij ook! Dag!')
    ]
  },
  {
    id: 'c-nietbegrijpen',
    title: 'Als je het niet verstaat',
    situation: 'Iemand vraagt je iets, maar praat snel.',
    category: 'dagelijks',
    emoji: '❓',
    lines: [
      l('Man', 'Bon tardi! Bo sa unda e tienda ta?', 'Goedemiddag! Weet jij waar de winkel is?'),
      l('Jij', 'Despensa, mi no ta komprondé. Bo por papia mas pokopoko?', 'Sorry, ik begrijp het niet. Kun je langzamer praten?', CHECK),
      l('Man', 'Bo sa unda e tienda ta?', 'Weet je waar de winkel is?'),
      l('Jij', 'Si! E tienda ta aya.', 'Ja! De winkel is daar.'),
      l('Man', 'Masha danki!', 'Heel erg bedankt!'),
      l('Jij', 'Di nada!', 'Graag gedaan!')
    ]
  },
  {
    id: 'c-smalltalk',
    title: 'Een praatje op het strand',
    situation: 'Iemand naast je op het strand begint een gesprek.',
    category: 'vakantie',
    emoji: '🏖️',
    lines: [
      l('Vrouw', 'Ta hasi kalor awe, no?', 'Het is warm vandaag, hè?', CHECK),
      l('Jij', 'Si, masha kalor! Bo ta biba aki?', 'Ja, heel warm! Woon jij hier?'),
      l('Vrouw', 'Si, mi ta di Kòrsou. I bo?', 'Ja, ik kom van Curaçao. En jij?'),
      l('Jij', 'Mi ta di Hulanda. Ta mi promé biaha na Kòrsou.', 'Ik kom uit Nederland. Het is mijn eerste keer op Curaçao.', CHECK),
      l('Vrouw', 'Bon biní! Bo gusta Kòrsou?', 'Welkom! Vind je Curaçao leuk?'),
      l('Jij', 'Si, mi gusta Kòrsou hopi!', 'Ja, ik vind Curaçao heel leuk!'),
      l('Vrouw', 'Kuantu dia bo ta keda?', 'Hoeveel dagen blijf je?'),
      l('Jij', 'Mi ta keda un siman.', 'Ik blijf een week.')
    ]
  },
  {
    id: 'c-afspreken',
    title: 'Afspreken met een vriend',
    situation: 'Een vriend nodigt je uit voor zaterdag.',
    category: 'tijd',
    emoji: '🤝',
    lines: [
      l('Ricky', 'Bo ke bai fiesta djasabra?', 'Wil je zaterdag naar een feest?'),
      l('Jij', 'Si, ku gusto! Ki ora nos ta topa?', 'Ja, graag! Hoe laat spreken we af?'),
      l('Ricky', 'Na nuebe or di anochi.', 'Om negen uur \'s avonds.', { ...CHECK, note: 'Tijdsaanduiding "nuebe or" controleren.' }),
      l('Jij', 'Bon. Unda nos ta topa?', 'Goed. Waar spreken we af?'),
      l('Ricky', 'Na mi kas.', 'Bij mij thuis.'),
      l('Jij', 'Bon, te djasabra!', 'Goed, tot zaterdag!')
    ]
  },
  {
    id: 'c-feest',
    title: 'Op een feestje',
    situation: 'Iemand vraagt je ten dans.',
    category: 'vakantie',
    emoji: '💃',
    lines: [
      l('Maria', 'Bon nochi! Bo ke baila?', 'Goedenavond! Wil je dansen?'),
      l('Jij', 'Mi no por baila bon...', 'Ik kan niet goed dansen...'),
      l('Maria', 'No ta nada! Nos ta baila huntu.', 'Geeft niks! We dansen samen.', CHECK),
      l('Jij', 'Bon, ku gusto!', 'Goed, graag!'),
      l('Maria', 'E músika ta dushi, no?', 'De muziek is lekker, hè?', CHECK),
      l('Jij', 'Si, masha dushi!', 'Ja, heel lekker!')
    ]
  },
  {
    id: 'c-familie',
    title: 'Over je familie praten',
    situation: 'Een collega wil je beter leren kennen.',
    category: 'dagelijks',
    emoji: '👨‍👩‍👧',
    lines: [
      l('Collega', 'Bo ta kasá?', 'Ben je getrouwd?'),
      l('Jij', 'Si, mi ta kasá. I bo?', 'Ja, ik ben getrouwd. En jij?'),
      l('Collega', 'Mi no ta kasá, pero mi tin un yu.', 'Ik ben niet getrouwd, maar ik heb een kind.'),
      l('Jij', 'Kuantu aña e tin?', 'Hoe oud is het?'),
      l('Collega', 'E tin sinku aña. Bo tin yu?', 'Vijf jaar. Heb jij kinderen?'),
      l('Jij', 'Si, mi tin dos yu.', 'Ja, ik heb twee kinderen.')
    ]
  },
  {
    id: 'c-dokter',
    title: 'Bij de dokter',
    situation: 'Je hebt hoofdpijn en gaat naar de huisarts.',
    category: 'dagelijks',
    emoji: '🩺',
    lines: [
      l('Dokter', 'Bon dia. Kon bo ta sinti bo?', 'Goedemorgen. Hoe voel je je?', CHECK),
      l('Jij', 'Mi no ta bon. Mi tin dolor di kabes.', 'Het gaat niet goed. Ik heb hoofdpijn.'),
      l('Dokter', 'Desde kuantu dia?', 'Sinds hoeveel dagen?', CHECK),
      l('Jij', 'Desde ayera.', 'Sinds gisteren.', CHECK),
      l('Dokter', 'Bo mester drumi i bebe hopi awa.', 'Je moet slapen en veel water drinken.'),
      l('Jij', 'Masha danki, dòkter.', 'Heel erg bedankt, dokter.')
    ]
  },

  // ── Uitbreiding 3 ───────────────────────────────────────
  {
    id: 'c-werk',
    title: 'Over je werk praten',
    situation: 'Je buurman wil weten wat je doet.',
    category: 'dagelijks',
    emoji: '💼',
    lines: [
      l('Buurman', 'Kiko bo ta traha?', 'Wat voor werk doe je?'),
      l('Jij', 'Mi ta maestro na Hulanda. I bo?', 'Ik ben leraar in Nederland. En jij?'),
      l('Buurman', 'Mi ta chofer di bùs.', 'Ik ben buschauffeur.'),
      l('Jij', 'Bo gusta bo trabou?', 'Vind je je werk leuk?'),
      l('Buurman', 'Si, mi gusta mi trabou. I mañan mi ta liber!', 'Ja, ik vind mijn werk leuk. En morgen ben ik vrij!'),
      l('Jij', 'Dushi! Pasa un bon dia!', 'Lekker! Fijne dag!')
    ]
  },
  {
    id: 'c-richting',
    title: 'De weg vragen in Punda',
    situation: 'Je zoekt de pontjesbrug in Willemstad.',
    category: 'vakantie',
    emoji: '🗺️',
    lines: [
      l('Jij', 'Despensa, unda e brug ta?', 'Pardon, waar is de brug?', CHECK),
      l('Man', 'Sigui stret i bira na man robes.', 'Ga rechtdoor en sla linksaf.', CHECK),
      l('Jij', 'E ta leu?', 'Is het ver?'),
      l('Man', 'No, e ta serka.', 'Nee, het is dichtbij.'),
      l('Jij', 'Masha danki!', 'Heel erg bedankt!'),
      l('Man', 'Ku gusto! Pasa un bon dia!', 'Graag gedaan! Fijne dag!')
    ]
  },
  {
    id: 'c-telefoon',
    title: 'Aan de telefoon',
    situation: 'Je belt een vriendin om af te spreken.',
    category: 'dagelijks',
    emoji: '📞',
    lines: [
      l('Anna', 'Haló?', 'Hallo?', CHECK),
      l('Jij', 'Bon tardi, ta Tom. Kon ta bai?', 'Goedemiddag, met Tom. Hoe gaat het?'),
      l('Anna', 'Bon, danki! Kiko ta pasa?', 'Goed, dank je! Wat is er?'),
      l('Jij', 'Bo ke bai playa mañan?', 'Wil je morgen naar het strand?'),
      l('Anna', 'Si, ku gusto! Ki ora?', 'Ja, graag! Hoe laat?'),
      l('Jij', 'Mañan mainta. Lo mi manda bo un mensahe.', 'Morgenochtend. Ik stuur je een bericht.', CHECK),
      l('Anna', 'Bon, te mañan!', 'Goed, tot morgen!')
    ]
  },
  {
    id: 'c-gevoel',
    title: 'Hoe voel je je?',
    situation: 'Een vriendin ziet dat je stil bent.',
    category: 'dagelijks',
    emoji: '💭',
    lines: [
      l('Lisa', 'Kiko bo tin? Bo ta tristu?', 'Wat is er met je? Ben je verdrietig?'),
      l('Jij', 'No, mi ta kansá so.', 'Nee, ik ben alleen moe.', CHECK),
      l('Lisa', 'Bo a drumi bon?', 'Heb je goed geslapen?'),
      l('Jij', 'No, mi no a drumi bon.', 'Nee, ik heb niet goed geslapen.'),
      l('Lisa', 'Bo mester sosegá un tiki.', 'Je moet even uitrusten.', CHECK),
      l('Jij', 'Bo tin rason. Danki!', 'Je hebt gelijk. Dank je!')
    ]
  },
  {
    id: 'c-hotelprobleem',
    title: 'Een probleem in het hotel',
    situation: 'Er klopt iets niet met je kamer.',
    category: 'vakantie',
    emoji: '🛎️',
    lines: [
      l('Jij', 'Bon dia. Tin un problema ku mi kamber.', 'Goedemorgen. Er is een probleem met mijn kamer.', CHECK),
      l('Receptie', 'Kiko ta pasa?', 'Wat is er aan de hand?'),
      l('Jij', 'E airco no ta traha.', 'De airco doet het niet.', CHECK),
      l('Receptie', 'Despensa! Lo mi manda un hende.', 'Sorry! Ik stuur iemand.', CHECK),
      l('Jij', 'Danki. I e kamber ta sushi tambe.', 'Dank je. En de kamer is ook vies.'),
      l('Receptie', 'Lo nos limpia e awor mesora.', 'We maken hem meteen schoon.', CHECK),
      l('Jij', 'Masha danki!', 'Heel erg bedankt!')
    ]
  }

];

export const conversationById = Object.fromEntries(conversations.map((c) => [c.id, c])) as Record<string, Conversation>;
