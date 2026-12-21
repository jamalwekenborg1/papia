import type { CategoryId, GrammarId, ResponsePair } from './types';

/**
 * REACTIEPAREN – een gesprek beginnen en terugpraten.
 *
 * r('id', 'wat de ander zegt', 'NL', 'jouw antwoord', 'NL', 'categorie', [grammatica], { review?, note?, audio? })
 * De grammatica-lijst geldt voor vraag + antwoord samen (voor de herhalingsmodus).
 */
const r = (
  id: string,
  prompt: string,
  promptNl: string,
  reply: string,
  replyNl: string,
  category: CategoryId,
  grammar: GrammarId[] = [],
  extra: Partial<ResponsePair> = {}
): ResponsePair => ({ id: `rp-${id}`, prompt, promptNl, reply, replyNl, category, grammar, ...extra });

const CHECK = { review: true };

export const responses: ResponsePair[] = [
  // ── Begroeten en hoe het gaat ───────────────────────────
  r('1', 'Bon dia!', 'Goedemorgen!', 'Bon dia! Kon ta bai?', 'Goedemorgen! Hoe gaat het?', 'kennismaken', ['ta'], { group: 'hoe' }),
  r('2', 'Kon ta bai?', 'Hoe gaat het?', 'Mi ta bon, danki. I bo?', 'Goed, dank je. En met jou?', 'kennismaken', ['ta', 'i'], { group: 'hoe' }),
  r('3', 'Kon ta?', 'Hoe is het?', 'Bon, danki.', 'Goed, dank je.', 'kennismaken', ['ta'], { group: 'hoe' }),
  r('4', 'Kiko ta pasa?', 'Hoe is het? / Wat is er?', 'Nada, tur kos bon.', 'Niks bijzonders, alles goed.', 'kennismaken', ['kiko', 'ta'], { group: 'hoe' }),
  r('37', 'Bo ta bon?', 'Gaat het goed met je?', 'Si, mi ta bon. Danki!', 'Ja, het gaat goed. Dank je!', 'kennismaken', ['ta'], { group: 'hoe' }),
  r('30', 'Kon bo ta sinti bo?', 'Hoe voel je je?', 'Mi ta bon, danki.', 'Ik voel me goed, dank je.', 'dagelijks', ['ta'], {
    ...CHECK,
    note: 'Formulering "sinti bo" controleren.',
    group: 'hoe'
  }),

  // ── Kennismaken ─────────────────────────────────────────
  r('5', 'Kon bo yama?', 'Hoe heet je?', 'Mi yama Tom. I bo?', 'Ik heet Tom. En jij?', 'kennismaken', ['i']),
  r('6', 'Di unda bo ta?', 'Waar kom je vandaan?', 'Mi ta di Hulanda.', 'Ik kom uit Nederland.', 'kennismaken', ['unda', 'ta']),
  r('7', 'Unda bo ta biba?', 'Waar woon je?', 'Mi ta biba na Amsterdam.', 'Ik woon in Amsterdam.', 'kennismaken', ['unda', 'ta']),
  r('8', 'Kuantu aña bo tin?', 'Hoe oud ben je?', 'Mi tin trinta aña.', 'Ik ben dertig jaar.', 'kennismaken', ['kuantu', 'tin']),
  r('9', 'Bo ta papia Papiamentu?', 'Spreek je Papiamentu?', 'Un tiki, mi ta siña ainda.', 'Een beetje, ik ben het nog aan het leren.', 'kennismaken', ['ta'], CHECK),
  r('28', 'Bo ta kasá?', 'Ben je getrouwd?', 'No, mi no ta kasá.', 'Nee, ik ben niet getrouwd.', 'dagelijks', ['no', 'ta']),
  r('29', 'Bo tin yu?', 'Heb je kinderen?', 'Si, mi tin dos yu.', 'Ja, ik heb twee kinderen.', 'dagelijks', ['tin']),
  r('32', 'Ken ta bo amigu?', 'Wie is je vriend?', 'Esaki ta Marco.', 'Dit is Marco.', 'dagelijks', ['ken', 'ta']),

  // ── Beleefd reageren ────────────────────────────────────
  r('10', 'Danki!', 'Dank je!', 'Di nada.', 'Graag gedaan.', 'kennismaken', [], { group: 'dank' }),
  r('11', 'Masha danki!', 'Heel erg bedankt!', 'Ku gusto!', 'Met plezier!', 'kennismaken', [], { group: 'dank' }),
  r('12', 'Despensa!', 'Sorry! / Pardon!', 'No ta nada.', 'Geeft niks.', 'kennismaken', ['no', 'ta']),
  r('13', 'Pasa un bon dia!', 'Fijne dag!', 'Danki, bo tambe!', 'Dank je, jij ook!', 'kennismaken', [], { group: 'dag' }),
  r('14', 'Bon biní na Kòrsou!', 'Welkom op Curaçao!', 'Masha danki!', 'Heel erg bedankt!', 'vakantie', [], { group: 'blij' }),
  r('15', 'Ayó!', 'Dag!', 'Ayó, te mañan!', 'Dag, tot morgen!', 'kennismaken', [], { group: 'dag' }),
  r('36', 'Felisidat!', 'Gefeliciteerd!', 'Masha danki!', 'Heel erg bedankt!', 'dagelijks', [], { group: 'blij' }),
  r('23', 'Bo por yuda mi?', 'Kun je me helpen?', 'Si, ku gusto.', 'Ja, graag.', 'dagelijks', ['por'], { group: 'ja' }),

  // ── Eten en drinken ─────────────────────────────────────
  r('16', 'Bo ke un serbes?', 'Wil je een biertje?', 'Si, por fabor.', 'Ja, graag.', 'eten', ['ke'], { group: 'ja' }),
  r('17', 'Bo tin hamber?', 'Heb je honger?', 'Si, mi tin hamber.', 'Ja, ik heb honger.', 'eten', ['tin']),
  r('18', 'Kiko bo ke bebe?', 'Wat wil je drinken?', 'Mi ke un awa, por fabor.', 'Ik wil een water, alsjeblieft.', 'restaurant', ['kiko', 'ke']),
  r('25', 'Kon e kuminda ta?', 'Hoe is het eten?', 'E ta masha dushi!', 'Het is heel lekker!', 'restaurant', ['ta']),
  r('40', 'Unda e baño ta?', 'Waar is het toilet?', 'E ta aya.', 'Het is daar.', 'restaurant', ['unda', 'ta']),

  // ── Doorvragen en smalltalk ─────────────────────────────
  r('19', 'Bo gusta Kòrsou?', 'Vind je Curaçao leuk?', 'Si, mi gusta Kòrsou hopi!', 'Ja, ik vind Curaçao heel leuk!', 'vakantie'),
  r('20', 'Ta bo promé biaha na Kòrsou?', 'Is het je eerste keer op Curaçao?', 'Si, ta mi promé biaha.', 'Ja, het is mijn eerste keer.', 'vakantie', ['ta'], CHECK),
  r('21', 'Kuantu dia bo ta keda?', 'Hoeveel dagen blijf je?', 'Mi ta keda un siman.', 'Ik blijf een week.', 'vakantie', ['kuantu', 'ta']),
  r('31', 'Kiko bo ta hasi?', 'Wat ben je aan het doen?', 'Mi ta traha.', 'Ik ben aan het werk.', 'dagelijks', ['kiko', 'ta']),
  r('38', 'Bo tin plaka?', 'Heb je geld?', 'No, mi no tin plaka.', 'Nee, ik heb geen geld.', 'winkelen', ['no', 'tin']),

  // ── Niet begrijpen ──────────────────────────────────────
  r('22', 'Bo ta komprondé?', 'Begrijp je het?', 'No, mi no ta komprondé. Bo por papia mas pokopoko?', 'Nee, ik begrijp het niet. Kun je langzamer praten?', 'kennismaken', ['no', 'ta', 'por'], CHECK),

  // ── Afspreken en tijd ───────────────────────────────────
  r('24', 'Bo ke baila?', 'Wil je dansen?', 'Si, ku gusto!', 'Ja, graag!', 'vakantie', ['ke'], { group: 'ja' }),
  r('26', 'Ki dia ta awe?', 'Welke dag is het vandaag?', 'Awe ta djasabra.', 'Vandaag is het zaterdag.', 'tijd', ['ta']),
  r('27', 'Nos ta topa mañan?', 'Zien we elkaar morgen?', 'Si, te mañan!', 'Ja, tot morgen!', 'tijd', ['ta'], { group: 'dag' }),
  r('33', 'Kiko bo a hasi ayera?', 'Wat heb je gisteren gedaan?', 'Mi a bai playa.', 'Ik ben naar het strand gegaan.', 'tijd', ['kiko', 'a']),
  r('34', 'Kiko lo bo hasi mañan?', 'Wat ga je morgen doen?', 'Lo mi bai sambuyá.', 'Ik ga duiken.', 'tijd', ['kiko', 'lo']),
  r('35', 'Bo por bin djaweps?', 'Kun je donderdag komen?', 'Kisas, mi no sa ainda.', 'Misschien, ik weet het nog niet.', 'tijd', ['por', 'no']),
  r('39', 'Ki ora nos ta topa?', 'Hoe laat spreken we af?', 'Mañan mainta.', 'Morgenochtend.', 'tijd', ['ta']),

  // ── Uitbreiding 3 ───────────────────────────────────────
  r('41', 'Kiko bo ta traha?', 'Wat voor werk doe je?', 'Mi ta maestro.', 'Ik ben leraar.', 'dagelijks', ['kiko', 'ta']),
  r('42', 'Ki kolo bo ke?', 'Welke kleur wil je?', 'Mi ke e blou.', 'Ik wil de blauwe.', 'winkelen', ['ke']),
  r('43', 'Lo kai awa awe?', 'Gaat het vandaag regenen?', 'Kisas, tin hopi nubia.', 'Misschien, er zijn veel wolken.', 'vakantie', ['lo', 'tin']),
  r('44', 'Bo ta tristu?', 'Ben je verdrietig?', 'No, mi ta kansá so.', 'Nee, ik ben alleen moe.', 'dagelijks', ['ta', 'no'], { review: true }),
  r('45', 'Mi ta stimabo.', 'Ik houd van je.', 'Ami tambe ta stimabo!', 'Ik ook van jou!', 'dagelijks', ['ta']),
  r('47', 'Bo ta papia Papiamentu bon!', 'Je spreekt goed Papiamentu!', 'Ai, masha danki!', 'Ach, heel erg bedankt!', 'kennismaken', ['ta'], { group: 'blij' }),
  r('48', 'Tin un problema?', 'Is er een probleem?', 'Si, e airco no ta traha.', 'Ja, de airco doet het niet.', 'vakantie', ['tin', 'no', 'ta'], { review: true }),
  r('49', 'Unda e kushina ta?', 'Waar is de keuken?', 'E ta aki, banda di e baño.', 'Hier, naast de badkamer.', 'dagelijks', ['unda', 'ta'], { review: true }),
  r('50', 'Kon mi ta yega Punda?', 'Hoe kom ik in Punda?', 'Sigui stret i bira na man drechi.', 'Ga rechtdoor en sla rechtsaf.', 'vakantie', ['ta', 'i'], { review: true }),
  r('51', 'E ta leu?', 'Is het ver?', 'No, e ta serka.', 'Nee, het is dichtbij.', 'vakantie', ['ta', 'no']),
  r('52', 'Kuantu e mango ta kosta?', 'Hoeveel kost de mango?', 'Un florin.', 'Eén gulden.', 'eten', ['kuantu', 'ta']),
  r('53', 'Bo ke un bakoba?', 'Wil je een banaan?', 'No, danki. Mi ke un mango.', 'Nee, dank je. Ik wil een mango.', 'eten', ['ke']),
  r('54', 'Kiko bo tin?', 'Wat is er met je?', 'Mi tin dolor di stoma.', 'Ik heb buikpijn.', 'dagelijks', ['kiko', 'tin']),
  r('55', 'Ken ta yama?', 'Wie belt er?', 'Ta Anna.', 'Het is Anna.', 'dagelijks', ['ken', 'ta']),
  r('56', 'Bo a drumi bon?', 'Heb je goed geslapen?', 'Si, mi a drumi masha bon.', 'Ja, ik heb heel goed geslapen.', 'tijd', ['a']),
  r('57', 'Bo ta rabiá?', 'Ben je boos?', 'No, mi no ta rabiá.', 'Nee, ik ben niet boos.', 'dagelijks', ['ta', 'no']),
  r('58', 'Bo a kome kaba?', 'Heb je al gegeten?', 'Si, mi a kome kaba.', 'Ja, ik heb al gegeten.', 'tijd', ['a']),
  r('59', 'Bo ta traha mañan?', 'Werk je morgen?', 'No, mañan mi ta liber.', 'Nee, morgen ben ik vrij.', 'dagelijks', ['ta', 'no']),
  r('60', 'Bo tin rason!', 'Je hebt gelijk!', 'Sigur!', 'Zeker!', 'kennismaken', ['tin']),
  r('61', 'Bo por limpia e kamber?', 'Kunt u de kamer schoonmaken?', 'Si, awor mesora.', 'Ja, meteen.', 'vakantie', ['por'], { review: true })

];

export const responseById = Object.fromEntries(responses.map((x) => [x.id, x])) as Record<string, ResponsePair>;
