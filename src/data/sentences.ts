import type { CategoryId, GrammarId, Sentence } from './types';

/**
 * ZINNEN – basis voor meerkeuze, zinnen bouwen en zelfstandig vertalen.
 *
 * s('id', 'Papiamentu', 'Nederlands', 'categorie', ['grammatica', ...], { extra })
 * - grammatica: welke grammatica-onderdelen in de zin voorkomen. De
 *   herhalingsmodus gebruikt dit om nooit nieuwe grammatica te tonen.
 * - extra: { alt: [...andere goede pap-vertalingen], altNl: [...], review: true, note, audio }
 */
const s = (
  id: string,
  pap: string,
  nl: string,
  category: CategoryId,
  grammar: GrammarId[] = [],
  extra: Partial<Sentence> = {}
): Sentence => ({ id: `s-${id}`, pap, nl, category, grammar, ...extra });

const CHECK = { review: true };

export const sentences: Sentence[] = [
  // ── Kennismaken ─────────────────────────────────────────
  s('k1', 'Bon dia, kon ta bai?', 'Goedemorgen, hoe gaat het?', 'kennismaken', ['ta']),
  s('k2', 'Mi ta bon, danki.', 'Het gaat goed met me, dank je.', 'kennismaken', ['ta'], {
    altNl: ['Ik ben goed, dank je.', 'Goed, dank je.']
  }),
  s('k3', 'Kon bo yama?', 'Hoe heet je?', 'kennismaken'),
  s('k4', 'Mi yama Anna.', 'Ik heet Anna.', 'kennismaken'),
  s('k5', 'Di unda bo ta?', 'Waar kom je vandaan?', 'kennismaken', ['unda', 'ta']),
  s('k6', 'Mi ta di Hulanda.', 'Ik kom uit Nederland.', 'kennismaken', ['ta']),
  s('k7', 'Kuantu aña bo tin?', 'Hoe oud ben je?', 'kennismaken', ['kuantu', 'tin']),
  s('k8', 'Mi tin trinta aña.', 'Ik ben dertig jaar.', 'kennismaken', ['tin'], {
    altNl: ['Ik ben dertig jaar oud.', 'Ik ben 30 jaar.']
  }),
  s('k9', 'Ken bo ta?', 'Wie ben jij?', 'kennismaken', ['ken', 'ta'], { altNl: ['Wie ben je?'] }),
  s('k10', 'Esaki ta mi amigu Marco.', 'Dit is mijn vriend Marco.', 'kennismaken', ['ta']),
  s('k11', 'Mi ta papia un tiki Papiamentu.', 'Ik spreek een beetje Papiamentu.', 'kennismaken', ['ta']),
  s('k12', 'Bo ta papia Hulandes?', 'Spreek je Nederlands?', 'kennismaken', ['ta']),
  s('k13', 'Mi no ta komprondé.', 'Ik begrijp het niet.', 'kennismaken', ['no', 'ta'], {
    altNl: ['Ik begrijp niet.', 'Ik snap het niet.']
  }),
  s('k14', 'Bo por papia mas pokopoko?', 'Kun je langzamer praten?', 'kennismaken', ['por'], {
    ...CHECK,
    note: 'Spelling "pokopoko" / "poko poko" controleren.',
    altNl: ['Kun je langzamer spreken?']
  }),
  s('k15', 'Mi ta biba na Amsterdam.', 'Ik woon in Amsterdam.', 'kennismaken', ['ta']),
  s('k16', 'Unda bo ta biba?', 'Waar woon je?', 'kennismaken', ['unda', 'ta']),
  s('k17', 'Mi ta siña Papiamentu.', 'Ik leer Papiamentu.', 'kennismaken', ['ta'], {
    altNl: ['Ik ben Papiamentu aan het leren.']
  }),
  s('k18', 'Mi ta di Hulanda, pero mi ta biba na Kòrsou.', 'Ik kom uit Nederland, maar ik woon op Curaçao.', 'kennismaken', ['ta', 'pero']),
  s('k19', 'Mi yama Anna i e ta mi amiga.', 'Ik heet Anna en zij is mijn vriendin.', 'kennismaken', ['i', 'ta']),

  // ── Eten en drinken ─────────────────────────────────────
  s('e1', 'Mi tin hamber.', 'Ik heb honger.', 'eten', ['tin']),
  s('e2', 'Mi tin set.', 'Ik heb dorst.', 'eten', ['tin']),
  s('e3', 'Mi ke awa.', 'Ik wil water.', 'eten', ['ke']),
  s('e4', 'Mi ke un kòfi, por fabor.', 'Ik wil een koffie, alsjeblieft.', 'eten', ['ke'], {
    altNl: ['Ik wil graag een koffie, alsjeblieft.']
  }),
  s('e5', 'Mi ta kome piská.', 'Ik eet vis.', 'eten', ['ta'], { altNl: ['Ik ben vis aan het eten.'] }),
  s('e6', 'Mi no ta kome karni.', 'Ik eet geen vlees.', 'eten', ['no', 'ta']),
  s('e7', 'Mi a kome galiña.', 'Ik heb kip gegeten.', 'eten', ['a'], { altNl: ['Ik at kip.'] }),
  s('e8', 'E kuminda ta dushi.', 'Het eten is lekker.', 'eten', ['ta']),
  s('e9', 'Kiko bo ke bebe?', 'Wat wil je drinken?', 'eten', ['kiko', 'ke']),
  s('e10', 'Tin pan i keshi.', 'Er is brood en kaas.', 'eten', ['tin', 'i']),
  s('e11', 'Mi ke aros, pero no batata.', 'Ik wil rijst, maar geen aardappel.', 'eten', ['ke', 'pero', 'no']),
  s('e12', 'Mi mester bebe awa, pasobra ta hasi kalor.', 'Ik moet water drinken, want het is warm.', 'eten', ['mester', 'pasobra', 'ta'], {
    altNl: ['Ik moet water drinken, omdat het warm is.']
  }),
  s('e13', 'Lo mi kome funchi mañan.', 'Ik zal morgen funchi eten.', 'eten', ['lo'], {
    altNl: ['Morgen eet ik funchi.', 'Ik ga morgen funchi eten.']
  }),
  s('e14', 'Mi por haña un otro serbes?', 'Mag ik nog een bier?', 'eten', ['por'], {
    ...CHECK,
    altNl: ['Kan ik nog een bier krijgen?']
  }),
  s('e15', 'Mi gusta pastechi.', 'Ik houd van pastechi.', 'eten', [], {
    altNl: ['Ik vind pastechi lekker.']
  }),
  s('e16', 'Kuantu pastechi bo ke?', 'Hoeveel pastechi wil je?', 'eten', ['kuantu', 'ke']),

  // ── Restaurants ─────────────────────────────────────────
  s('r1', 'Un mesa pa dos, por fabor.', 'Een tafel voor twee, alstublieft.', 'restaurant', [], {
    altNl: ['Een tafel voor twee, alsjeblieft.']
  }),
  s('r2', 'E kuenta, por fabor.', 'De rekening, alstublieft.', 'restaurant', [], {
    altNl: ['De rekening, alsjeblieft.']
  }),
  s('r3', 'Kiko bo ta rekomendá?', 'Wat raad je aan?', 'restaurant', ['kiko', 'ta'], {
    ...CHECK,
    altNl: ['Wat raadt u aan?']
  }),
  s('r4', 'Mi por haña e menu, por fabor?', 'Mag ik de menukaart, alstublieft?', 'restaurant', ['por'], CHECK),
  s('r5', 'E kuminda tabata masha dushi.', 'Het eten was heel lekker.', 'restaurant', ['ta']),
  s('r6', 'Unda e baño ta?', 'Waar is het toilet?', 'restaurant', ['unda', 'ta']),
  s('r7', 'Ken ta paga?', 'Wie betaalt?', 'restaurant', ['ken', 'ta']),
  s('r8', 'Kuantu e kuminda ta kosta?', 'Hoeveel kost het eten?', 'restaurant', ['kuantu', 'ta']),
  s('r9', 'Mi ke piská, pasobra mi no ta kome karni.', 'Ik wil vis, want ik eet geen vlees.', 'restaurant', ['ke', 'pasobra', 'no', 'ta']),
  s('r10', 'Tin un mesa pafó?', 'Is er een tafel buiten?', 'restaurant', ['tin']),
  s('r11', 'Mi por paga ku karchi?', 'Kan ik met (de) kaart betalen?', 'restaurant', ['por'], {
    ...CHECK,
    note: 'Woord voor bankpas/kaart ("karchi") controleren.'
  }),
  s('r12', 'Nos ke dos serbes i un awa.', 'Wij willen twee bier en een water.', 'restaurant', ['ke', 'i']),

  // ── Dagelijkse gesprekken ───────────────────────────────
  s('d1', 'Kiko bo ta hasi?', 'Wat ben je aan het doen?', 'dagelijks', ['kiko', 'ta'], { altNl: ['Wat doe je?'] }),
  s('d2', 'Mi ta traha.', 'Ik ben aan het werk.', 'dagelijks', ['ta'], { altNl: ['Ik werk.'] }),
  s('d3', 'Mi mester bai trabou.', 'Ik moet naar mijn werk.', 'dagelijks', ['mester'], {
    altNl: ['Ik moet naar het werk.', 'Ik moet naar werk gaan.']
  }),
  s('d4', 'Ki ora ta?', 'Hoe laat is het?', 'dagelijks'),
  s('d5', 'Awe ta hasi kalor.', 'Het is warm vandaag.', 'dagelijks', ['ta'], { altNl: ['Vandaag is het warm.'] }),
  s('d6', 'Mi ta kansá.', 'Ik ben moe.', 'dagelijks', ['ta']),
  s('d7', 'Mi no sa.', 'Ik weet het niet.', 'dagelijks', ['no'], { altNl: ['Ik weet niet.'] }),
  s('d8', 'Mi tin un ruman homber.', 'Ik heb een broer.', 'dagelijks', ['tin']),
  s('d9', 'Unda bo kas ta?', 'Waar is je huis?', 'dagelijks', ['unda', 'ta']),
  s('d10', 'Mi no por bin, pasobra mi ta malu.', 'Ik kan niet komen, want ik ben ziek.', 'dagelijks', ['no', 'por', 'pasobra', 'ta']),
  s('d11', 'Mi mama i mi tata ta na kas.', 'Mijn moeder en mijn vader zijn thuis.', 'dagelijks', ['i', 'ta']),
  s('d12', 'Ayera mi a traha.', 'Gisteren heb ik gewerkt.', 'dagelijks', ['a'], { altNl: ['Ik heb gisteren gewerkt.'] }),
  s('d13', 'Ken ta bo amigu?', 'Wie is je vriend?', 'dagelijks', ['ken', 'ta']),
  s('d14', 'Pasa un bon dia!', 'Fijne dag!', 'dagelijks', [], { altNl: ['Prettige dag!', 'Een fijne dag!'] }),
  s('d15', 'Mi ta kontentu.', 'Ik ben blij.', 'dagelijks', ['ta']),
  s('d16', 'Mi ke drumi, pero mi mester traha.', 'Ik wil slapen, maar ik moet werken.', 'dagelijks', ['ke', 'pero', 'mester']),

  // ── Voetbal ─────────────────────────────────────────────
  s('v1', 'Mi ta wak e wega.', 'Ik kijk naar de wedstrijd.', 'voetbal', ['ta']),
  s('v2', 'Ken a gana?', 'Wie heeft gewonnen?', 'voetbal', ['ken', 'a']),
  s('v3', 'Kòrsou a gana!', 'Curaçao heeft gewonnen!', 'voetbal', ['a']),
  s('v4', 'Nos a pèrdè.', 'Wij hebben verloren.', 'voetbal', ['a']),
  s('v5', 'E hungadó a hasi un gol.', 'De speler heeft een doelpunt gemaakt.', 'voetbal', ['a'], {
    ...CHECK,
    note: 'Mogelijk is "a marka un gol" gangbaarder.'
  }),
  s('v6', 'Mi ta hunga futbòl.', 'Ik speel voetbal.', 'voetbal', ['ta']),
  s('v7', 'Mañan Kòrsou lo hunga.', 'Morgen speelt Curaçao.', 'voetbal', ['lo'], {
    ...CHECK,
    note: 'Woordvolgorde met lo controleren ("Mañan lo Kòrsou hunga").',
    altNl: ['Curaçao speelt morgen.', 'Morgen zal Curaçao spelen.']
  }),
  s('v8', 'E wega tabata bon, pero nos a pèrdè.', 'De wedstrijd was goed, maar we hebben verloren.', 'voetbal', ['ta', 'pero', 'a']),
  s('v9', 'Mi no por hunga futbòl bon.', 'Ik kan niet goed voetballen.', 'voetbal', ['no', 'por']),
  s('v10', 'Ken ta hunga awe?', 'Wie speelt er vandaag?', 'voetbal', ['ken', 'ta'], { altNl: ['Wie speelt vandaag?'] }),
  s('v11', 'Mi ke wak futbòl, pasobra Kòrsou ta hunga.', 'Ik wil voetbal kijken, want Curaçao speelt.', 'voetbal', ['ke', 'pasobra', 'ta']),

  // ── Winkelen ────────────────────────────────────────────
  s('w1', 'Kuantu esaki ta kosta?', 'Hoeveel kost dit?', 'winkelen', ['kuantu', 'ta']),
  s('w2', 'E ta muchu karu.', 'Het is te duur.', 'winkelen', ['ta']),
  s('w3', 'E ta barata.', 'Het is goedkoop.', 'winkelen', ['ta']),
  s('w4', 'Mi ta buska sapatu.', 'Ik zoek schoenen.', 'winkelen', ['ta']),
  s('w5', 'Mi ke kumpra esaki.', 'Ik wil dit kopen.', 'winkelen', ['ke']),
  s('w6', 'Mi no tin plaka.', 'Ik heb geen geld.', 'winkelen', ['no', 'tin']),
  s('w7', 'Mi a kumpra paña.', 'Ik heb kleren gekocht.', 'winkelen', ['a'], { altNl: ['Ik heb kleding gekocht.'] }),
  s('w8', 'Mi por purba esaki?', 'Mag ik dit passen?', 'winkelen', ['por'], { altNl: ['Kan ik dit passen?', 'Mag ik dit proberen?'] }),
  s('w9', 'Unda e tienda ta?', 'Waar is de winkel?', 'winkelen', ['unda', 'ta']),
  s('w10', 'Mi mester kumpra pan i lechi.', 'Ik moet brood en melk kopen.', 'winkelen', ['mester', 'i']),
  s('w11', 'Bo tin esaki na blou?', 'Heb je dit in het blauw?', 'winkelen', ['tin'], CHECK),
  s('w12', 'Mi ta wak so, danki.', 'Ik kijk alleen even, dank je.', 'winkelen', ['ta'], CHECK),

  // ── Vakantie ────────────────────────────────────────────
  s('h1', 'Unda e playa ta?', 'Waar is het strand?', 'vakantie', ['unda', 'ta']),
  s('h2', 'Mi ta bai playa.', 'Ik ga naar het strand.', 'vakantie', ['ta']),
  s('h3', 'E laman ta bunita.', 'De zee is mooi.', 'vakantie', ['ta']),
  s('h4', 'Unda e hotèl ta?', 'Waar is het hotel?', 'vakantie', ['unda', 'ta']),
  s('h5', 'Mi a yega ayera.', 'Ik ben gisteren aangekomen.', 'vakantie', ['a']),
  s('h6', 'Aki ta masha bunita.', 'Het is hier heel mooi.', 'vakantie', ['ta']),
  s('h7', 'Mi ke landa, pero e awa ta friu.', 'Ik wil zwemmen, maar het water is koud.', 'vakantie', ['ke', 'pero', 'ta']),
  s('h8', 'Lo nos bai sambuyá mañan.', 'We gaan morgen duiken.', 'vakantie', ['lo'], {
    altNl: ['Wij zullen morgen gaan duiken.', 'Morgen gaan we duiken.']
  }),
  s('h9', 'Mi ke hür un outo.', 'Ik wil een auto huren.', 'vakantie', ['ke'], {
    ...CHECK,
    note: 'Spelling van "hür" (huren) controleren.'
  }),
  s('h10', 'Mi ta di vakashon.', 'Ik ben op vakantie.', 'vakantie', ['ta'], CHECK),
  s('h11', 'Lo mi bolbe bin!', 'Ik kom terug!', 'vakantie', ['lo'], {
    ...CHECK,
    altNl: ['Ik zal terugkomen!']
  }),
  s('h12', 'Tin bùs pa Punda?', 'Is er een bus naar Punda?', 'vakantie', ['tin'], CHECK),

  // ── Verleden, heden en toekomst ─────────────────────────
  s('t1', 'Mi ta kome.', 'Ik eet.', 'tijd', ['ta'], { altNl: ['Ik ben aan het eten.'] }),
  s('t2', 'Mi a kome.', 'Ik heb gegeten.', 'tijd', ['a'], { altNl: ['Ik at.'] }),
  s('t3', 'Lo mi kome.', 'Ik zal eten.', 'tijd', ['lo'], { altNl: ['Ik ga eten.'] }),
  s('t4', 'Mi tabata kome.', 'Ik was aan het eten.', 'tijd', ['ta']),
  s('t5', 'Lo mi bai mañan.', 'Ik ga morgen.', 'tijd', ['lo'], { altNl: ['Ik zal morgen gaan.'] }),
  s('t6', 'Mi a bai ayera.', 'Ik ben gisteren gegaan.', 'tijd', ['a'], { altNl: ['Ik ging gisteren.'] }),
  s('t7', 'E ta papia awor.', 'Hij praat nu.', 'tijd', ['ta'], { altNl: ['Zij praat nu.', 'Hij is nu aan het praten.', 'Zij is nu aan het praten.'] }),
  s('t8', 'E no a traha.', 'Hij heeft niet gewerkt.', 'tijd', ['no', 'a'], { altNl: ['Zij heeft niet gewerkt.'] }),
  s('t9', 'Kiko bo a hasi ayera?', 'Wat heb je gisteren gedaan?', 'tijd', ['kiko', 'a']),
  s('t10', 'Kiko lo bo hasi mañan?', 'Wat ga je morgen doen?', 'tijd', ['kiko', 'lo'], { altNl: ['Wat zul je morgen doen?'] }),
  s('t11', 'Nan a bai kas.', 'Ze zijn naar huis gegaan.', 'tijd', ['a'], { altNl: ['Zij zijn naar huis gegaan.'] }),
  s('t12', 'Ayera mi a kome, awe mi ta kome i mañan lo mi kome.', 'Gisteren at ik, vandaag eet ik en morgen zal ik eten.', 'tijd', ['a', 'ta', 'lo', 'i']),
  s('t13', 'Mi no ta bai awe, pasobra mi ta kansá.', 'Ik ga vandaag niet, want ik ben moe.', 'tijd', ['no', 'ta', 'pasobra']),

  // ── Gespreksbasis: beginnen ─────────────────────────────
  s('g1', 'Bon dia! Kon ta?', 'Goedemorgen! Hoe is het?', 'kennismaken', ['ta']),
  s('g2', 'Bon tardi, kon bo ta?', 'Goedemiddag, hoe gaat het met je?', 'kennismaken', ['ta'], { altNl: ['Goedemiddag, hoe is het met je?'] }),
  s('g3', 'Kiko ta pasa?', 'Hoe is het?', 'kennismaken', ['kiko', 'ta'], { altNl: ['Wat is er?', 'Wat is er aan de hand?'] }),
  s('g4', 'Despensa, bo ta papia Hulandes?', 'Pardon, spreek je Nederlands?', 'kennismaken', ['ta']),
  s('g5', 'Bon dia, mi yama Tom.', 'Goedemorgen, ik heet Tom.', 'kennismaken'),
  s('g6', 'Mi por puntra bo algu?', 'Mag ik je iets vragen?', 'kennismaken', ['por'], { altNl: ['Kan ik je iets vragen?'] }),

  // ── Gespreksbasis: antwoorden en terugvragen ────────────
  s('g7', 'Mi ta bon, danki. I bo?', 'Goed, dank je. En jij?', 'kennismaken', ['ta', 'i'], { altNl: ['Het gaat goed, dank je. En met jou?'] }),
  s('g8', 'Ami tambe ta bon.', 'Met mij gaat het ook goed.', 'kennismaken', ['ta'], { alt: ['Mi tambe ta bon.'], altNl: ['Ik ben ook goed.'] }),
  s('g9', 'Nada, tur kos bon.', 'Niks bijzonders, alles goed.', 'kennismaken', [], { altNl: ['Niets, alles goed.'] }),
  s('g10', 'Mi tambe!', 'Ik ook!', 'kennismaken'),
  s('g11', 'Danki, bo tambe!', 'Dank je, jij ook!', 'kennismaken'),
  s('g12', 'Mi ta di Hulanda. I bo, di unda bo ta?', 'Ik kom uit Nederland. En jij, waar kom jij vandaan?', 'kennismaken', ['ta', 'i', 'unda']),

  // ── Gespreksbasis: doorvragen ───────────────────────────
  s('g13', 'Di bèrdat?', 'Echt waar?', 'dagelijks'),
  s('g14', 'Ta bèrdat.', 'Dat is waar.', 'dagelijks', ['ta'], { altNl: ['Het is waar.'] }),
  s('g15', 'Kuantu dia bo ta keda?', 'Hoeveel dagen blijf je?', 'vakantie', ['kuantu', 'ta']),
  s('g16', 'Mi ta keda un siman.', 'Ik blijf een week.', 'vakantie', ['ta']),
  s('g17', 'Bo gusta Kòrsou?', 'Vind je Curaçao leuk?', 'vakantie', [], { altNl: ['Houd je van Curaçao?'] }),
  s('g18', 'Si, mi gusta Kòrsou hopi!', 'Ja, ik vind Curaçao heel leuk!', 'vakantie', [], { altNl: ['Ja, ik houd heel veel van Curaçao!'] }),
  s('g19', 'Ta bo promé biaha na Kòrsou?', 'Is het je eerste keer op Curaçao?', 'vakantie', ['ta'], CHECK),

  // ── Gespreksbasis: niet begrijpen ───────────────────────
  s('g20', 'Kiko bo a bisa?', 'Wat zei je?', 'dagelijks', ['kiko', 'a'], { altNl: ['Wat heb je gezegd?'] }),
  s('g21', 'Bo por bisa esei atrobe?', 'Kun je dat nog een keer zeggen?', 'dagelijks', ['por'], { altNl: ['Kun je dat herhalen?'] }),
  s('g22', 'Kiko esei ke men?', 'Wat betekent dat?', 'dagelijks', ['kiko', 'ke'], { note: '"ke men" = betekenen (letterlijk: wil zeggen).' }),
  s('g23', 'Kon bo ta bisa esaki na Papiamentu?', 'Hoe zeg je dit in het Papiamentu?', 'dagelijks', ['ta']),
  s('g24', 'Mi no ta komprondé, mi ta siña ainda.', 'Ik begrijp het niet, ik ben nog aan het leren.', 'dagelijks', ['no', 'ta'], CHECK),

  // ── Gespreksbasis: beleefd reageren ─────────────────────
  s('g25', 'Ku gusto!', 'Met plezier!', 'kennismaken', [], { altNl: ['Graag gedaan!', 'Graag!'] }),
  s('g26', 'No ta nada.', 'Geeft niks.', 'kennismaken', ['no', 'ta'], { altNl: ['Het is niets.', 'Geen probleem.'] }),
  s('g27', 'Despensa, mi ta lat.', 'Sorry, ik ben te laat.', 'kennismaken', ['ta'], CHECK),
  s('g28', 'Bo por yuda mi, por fabor?', 'Kun je me helpen, alsjeblieft?', 'dagelijks', ['por']),
  s('g29', 'Sigur, ku gusto.', 'Zeker, graag.', 'dagelijks', [], { altNl: ['Zeker, met plezier.'] }),
  s('g30', 'Felisidat!', 'Gefeliciteerd!', 'dagelijks'),

  // ── Dagen van de week ───────────────────────────────────
  s('g31', 'Ki dia ta awe?', 'Welke dag is het vandaag?', 'tijd', ['ta'], { altNl: ['Wat voor dag is het vandaag?'] }),
  s('g32', 'Awe ta djaluna.', 'Vandaag is het maandag.', 'tijd', ['ta'], { altNl: ['Het is vandaag maandag.'] }),
  s('g33', 'Mañan ta djamars.', 'Morgen is het dinsdag.', 'tijd', ['ta']),
  s('g34', 'Djasabra lo mi bai playa.', 'Zaterdag ga ik naar het strand.', 'tijd', ['lo'], { altNl: ['Op zaterdag ga ik naar het strand.'] }),
  s('g35', 'Djadumingu mi no ta traha.', 'Op zondag werk ik niet.', 'tijd', ['no', 'ta'], { altNl: ['Zondag werk ik niet.'] }),

  // ── Getallen ────────────────────────────────────────────
  s('g36', 'Mi tin binti aña.', 'Ik ben twintig jaar.', 'winkelen', ['tin'], { altNl: ['Ik ben 20 jaar.'] }),
  s('g37', 'Esaki ta kosta sinkuenta florin.', 'Dit kost vijftig gulden.', 'winkelen', ['ta'], { altNl: ['Dit kost 50 gulden.'] }),
  s('g38', 'Ta shen florin.', 'Het is honderd gulden.', 'winkelen', ['ta'], { altNl: ['Het kost honderd gulden.'] }),
  s('g39', 'Nos ta kinse hende.', 'We zijn met vijftien mensen.', 'winkelen', ['ta'], { altNl: ['Wij zijn met 15 mensen.'] }),

  // ── Familie ─────────────────────────────────────────────
  s('g40', 'Bo tin yu?', 'Heb je kinderen?', 'dagelijks', ['tin']),
  s('g41', 'Si, mi tin dos yu.', 'Ja, ik heb twee kinderen.', 'dagelijks', ['tin']),
  s('g42', 'Bo ta kasá?', 'Ben je getrouwd?', 'dagelijks', ['ta']),
  s('g43', 'Mi wela i mi tawela ta biba na Kòrsou.', 'Mijn oma en opa wonen op Curaçao.', 'dagelijks', ['i', 'ta']),
  s('g44', 'Mi tio tin un kas grandi.', 'Mijn oom heeft een groot huis.', 'dagelijks', ['tin']),

  // ── Gezondheid ──────────────────────────────────────────
  s('g45', 'Mi tin dolor di kabes.', 'Ik heb hoofdpijn.', 'dagelijks', ['tin']),
  s('g46', 'Unda tin un botika?', 'Waar is er een apotheek?', 'dagelijks', ['unda', 'tin'], { altNl: ['Waar is een apotheek?'] }),
  s('g47', 'Mi mester bai dòkter.', 'Ik moet naar de dokter.', 'dagelijks', ['mester']),
  s('g48', 'Kon bo ta sinti bo?', 'Hoe voel je je?', 'dagelijks', ['ta'], CHECK),
  s('g49', 'Mi mester tuma remedi.', 'Ik moet medicijnen nemen.', 'dagelijks', ['mester'], { altNl: ['Ik moet medicijnen innemen.'] }),

  // ── Uitgaan ─────────────────────────────────────────────
  s('g50', 'Bo ke baila?', 'Wil je dansen?', 'vakantie', ['ke']),
  s('g51', 'Si, ku gusto!', 'Ja, graag!', 'vakantie', [], { altNl: ['Ja, met plezier!'] }),
  s('g52', 'E músika ta dushi!', 'De muziek is lekker!', 'vakantie', ['ta'], { altNl: ['De muziek is fijn!'] }),
  s('g53', 'Tin fiesta awe nochi.', 'Er is vanavond een feest.', 'vakantie', ['tin'], { altNl: ['Vanavond is er een feest.'] }),
  s('g54', 'Mi no por baila, pero mi ta kanta!', 'Ik kan niet dansen, maar ik zing wel!', 'vakantie', ['no', 'por', 'pero', 'ta']),

  // ── Afspreken ───────────────────────────────────────────
  s('g55', 'Ki ora nos ta topa?', 'Hoe laat spreken we af?', 'tijd', ['ta'], { altNl: ['Hoe laat zien we elkaar?'] }),
  s('g56', 'Nos ta topa mañan.', 'We zien elkaar morgen.', 'tijd', ['ta'], { altNl: ['Wij zien elkaar morgen.'] }),
  s('g57', 'Bo por bin djaweps?', 'Kun je donderdag komen?', 'tijd', ['por']),
  s('g58', 'Kisas, mi no sa ainda.', 'Misschien, ik weet het nog niet.', 'tijd', ['no']),
  s('g59', 'Lo mi yama bo.', 'Ik zal je bellen.', 'tijd', ['lo'], { altNl: ['Ik bel je.'] }),

  // ── Smalltalk op het strand ─────────────────────────────
  s('g60', 'Ta hasi kalor awe, no?', 'Het is warm vandaag, hè?', 'vakantie', ['ta'], CHECK),
  s('g61', 'Si, e solo ta fuerte.', 'Ja, de zon is sterk.', 'vakantie', ['ta']),
  s('g62', 'E awa ta dushi?', 'Is het water lekker?', 'vakantie', ['ta']),
  s('g63', 'Bo ta biba aki?', 'Woon jij hier?', 'vakantie', ['ta']),
  s('g64', 'No, mi ta keda den un hotèl.', 'Nee, ik verblijf in een hotel.', 'vakantie', ['no', 'ta'], CHECK),

  // ── Uitbreiding 3 ───────────────────────────────────────
  // Kleuren
  s('x1', 'Ki kolo bo ke?', 'Welke kleur wil je?', 'winkelen', ['ke']),
  s('x2', 'Mi ke e blou.', 'Ik wil de blauwe.', 'winkelen', ['ke']),
  s('x3', 'E laman ta blou i bèrdè.', 'De zee is blauw en groen.', 'winkelen', ['ta', 'i']),
  s('x4', 'Mi tin un outo kòrá.', 'Ik heb een rode auto.', 'winkelen', ['tin']),
  s('x5', 'E paña blanku ta barata.', 'De witte kleren zijn goedkoop.', 'winkelen', ['ta']),
  // Weer
  s('x6', 'Lo kai awa awe?', 'Gaat het vandaag regenen?', 'vakantie', ['lo']),
  s('x7', 'Tin hopi nubia.', 'Er zijn veel wolken.', 'vakantie', ['tin']),
  s('x8', 'E solo ta kima!', 'De zon brandt!', 'vakantie', ['ta']),
  s('x9', 'Tin hopi bientu awe.', 'Er is veel wind vandaag.', 'vakantie', ['tin'], { altNl: ['Het waait hard vandaag.'] }),
  s('x10', 'Ayera a kai hopi awa.', 'Gisteren heeft het veel geregend.', 'vakantie', ['a']),
  // In huis
  s('x11', 'Unda e kushina ta?', 'Waar is de keuken?', 'dagelijks', ['unda', 'ta']),
  s('x12', 'E kamber ta grandi i limpi.', 'De kamer is groot en schoon.', 'dagelijks', ['ta', 'i']),
  s('x13', 'Bo por habri e bentana?', 'Kun je het raam openmaken?', 'dagelijks', ['por']),
  s('x14', 'Mi ta drumi den e kama grandi.', 'Ik slaap in het grote bed.', 'dagelijks', ['ta']),
  s('x15', 'Sera e porta, por fabor.', 'Doe de deur dicht, alsjeblieft.', 'dagelijks', [], { altNl: ['Sluit de deur, alsjeblieft.'] }),
  // Werk
  s('x16', 'Kiko bo ta traha?', 'Wat voor werk doe je?', 'dagelijks', ['kiko', 'ta'], { altNl: ['Wat doe je voor werk?'] }),
  s('x17', 'Mi ta maestro.', 'Ik ben leraar.', 'dagelijks', ['ta']),
  s('x18', 'Mi ta traha na un ofisina.', 'Ik werk op een kantoor.', 'dagelijks', ['ta']),
  s('x19', 'Mi tata ta chofer di bùs.', 'Mijn vader is buschauffeur.', 'dagelijks', ['ta']),
  s('x20', 'Mañan mi ta liber.', 'Morgen ben ik vrij.', 'dagelijks', ['ta']),
  // Fruit
  s('x21', 'Kuantu e mango ta kosta?', 'Hoeveel kost de mango?', 'eten', ['kuantu', 'ta']),
  s('x22', 'Mi ke dos bakoba i un patia.', 'Ik wil twee bananen en een watermeloen.', 'eten', ['ke', 'i']),
  s('x23', 'Mi gusta djus di sinas.', 'Ik houd van sinaasappelsap.', 'eten', [], { altNl: ['Ik vind sinaasappelsap lekker.'] }),
  s('x24', 'E mango ta dushi i barata.', 'De mango is lekker en goedkoop.', 'eten', ['ta', 'i']),
  s('x25', 'Tin awa di kokos?', 'Is er kokoswater?', 'eten', ['tin']),
  // Richting
  s('x26', 'Sigui stret i bira na man drechi.', 'Ga rechtdoor en sla rechtsaf.', 'vakantie', ['i'], { review: true }),
  s('x27', 'Bira na man robes.', 'Sla linksaf.', 'vakantie', [], { review: true }),
  s('x28', 'E hotèl ta leu?', 'Is het hotel ver?', 'vakantie', ['ta']),
  s('x29', 'No, e ta serka.', 'Nee, het is dichtbij.', 'vakantie', ['no', 'ta']),
  s('x30', 'Kon mi ta yega Punda?', 'Hoe kom ik in Punda?', 'vakantie', ['ta'], { review: true }),
  // Gevoelens
  s('x31', 'Mi ta tristu awe.', 'Ik ben verdrietig vandaag.', 'dagelijks', ['ta']),
  s('x32', 'Bo ta rabiá?', 'Ben je boos?', 'dagelijks', ['ta']),
  s('x33', 'Mi ta stimabo.', 'Ik houd van je.', 'dagelijks', ['ta']),
  s('x34', 'Mi ta strañabo.', 'Ik mis je.', 'dagelijks', ['ta']),
  s('x35', 'Mi ta spantá di kachó.', 'Ik ben bang voor honden.', 'dagelijks', ['ta'], { review: true, note: 'Voorzetsel "di" controleren.' }),
  // Telefoneren
  s('x36', 'Lo mi yama bo despues.', 'Ik bel je later.', 'dagelijks', ['lo'], { altNl: ['Ik zal je later bellen.'] }),
  s('x37', 'Manda mi un mensahe.', 'Stuur me een bericht.', 'dagelijks', [], { review: true }),
  s('x38', 'Mi no tin bo number.', 'Ik heb je nummer niet.', 'dagelijks', ['no', 'tin'], { review: true }),
  s('x39', 'Ken ta yama?', 'Wie belt er?', 'dagelijks', ['ken', 'ta']),
  s('x40', 'Bo a risibí mi mensahe?', 'Heb je mijn bericht ontvangen?', 'dagelijks', ['a'], { review: true }),
  // Complimenten
  s('x41', 'Bo ta papia Papiamentu bon!', 'Je spreekt goed Papiamentu!', 'kennismaken', ['ta']),
  s('x42', 'Bo kas ta masha bunita.', 'Je huis is heel mooi.', 'kennismaken', ['ta']),
  s('x43', 'E kuminda tabata masha dushi, danki!', 'Het eten was heel lekker, dank je!', 'kennismaken', ['ta']),
  s('x44', 'Mi gusta bo paña.', 'Ik vind je kleren mooi.', 'kennismaken'),
  s('x45', 'Bo tin rason.', 'Je hebt gelijk.', 'kennismaken', ['tin']),
  // Problemen
  s('x46', 'Tin un problema.', 'Er is een probleem.', 'vakantie', ['tin']),
  s('x47', 'E airco no ta traha.', 'De airco doet het niet.', 'vakantie', ['no', 'ta'], { review: true }),
  s('x48', 'E kamber ta sushi.', 'De kamer is vies.', 'vakantie', ['ta']),
  s('x49', 'Bo por limpia e kamber, por fabor?', 'Kunt u de kamer schoonmaken, alstublieft?', 'vakantie', ['por']),
  s('x50', 'Mi a pèrdè mi plaka.', 'Ik ben mijn geld kwijt.', 'vakantie', ['a'], { altNl: ['Ik heb mijn geld verloren.'] }),
  s('x51', 'Mi a kome kaba.', 'Ik heb al gegeten.', 'tijd', ['a']),
  s('x52', 'Bo a drumi bon?', 'Heb je goed geslapen?', 'tijd', ['a']),

  // ── Uitbreiding 4: grammatica in zinnen ─────────────────
  // persoonlijke voornaamwoorden
  s('y1', 'Nos ta bai playa.', 'Wij gaan naar het strand.', 'vakantie', ['pronomen', 'ta']),
  s('y2', 'Boso ta kontentu?', 'Zijn jullie blij?', 'dagelijks', ['pronomen', 'ta']),
  s('y3', 'Nan tin hamber.', 'Zij hebben honger.', 'eten', ['pronomen', 'tin']),
  s('y4', 'E ta mi amigu.', 'Hij is mijn vriend.', 'kennismaken', ['pronomen', 'ta'], { altNl: ['Zij is mijn vriendin.'] }),
  s('y5', 'Nos no ta kansá.', 'Wij zijn niet moe.', 'dagelijks', ['pronomen', 'no', 'ta']),
  // lidwoorden
  s('y6', 'E kas ta grandi.', 'Het huis is groot.', 'dagelijks', ['lidwoord', 'ta']),
  s('y7', 'Mi tin un outo.', 'Ik heb een auto.', 'dagelijks', ['lidwoord', 'tin']),
  s('y8', 'E outo ta karu.', 'De auto is duur.', 'winkelen', ['lidwoord', 'ta']),
  s('y9', 'Mi a mira un kachó.', 'Ik heb een hond gezien.', 'dagelijks', ['lidwoord', 'a']),
  // meervoud
  s('y10', 'E kasnan ta bunita.', 'De huizen zijn mooi.', 'vakantie', ['nan', 'lidwoord', 'ta']),
  s('y11', 'E yunan ta hunga.', 'De kinderen spelen.', 'dagelijks', ['nan', 'lidwoord', 'ta']),
  s('y12', 'Mi tin dos kachó.', 'Ik heb twee honden.', 'dagelijks', ['tin']),
  s('y13', 'E playanan ta bunita.', 'De stranden zijn mooi.', 'vakantie', ['nan', 'lidwoord', 'ta']),
  s('y14', 'Unda e yunan ta?', 'Waar zijn de kinderen?', 'dagelijks', ['nan', 'lidwoord', 'unda', 'ta']),
  // bezit
  s('y15', 'Esaki ta mi kas.', 'Dit is mijn huis.', 'kennismaken', ['ta']),
  s('y16', 'Su yu ta malu.', 'Zijn kind is ziek.', 'dagelijks', ['bezit', 'ta'], { altNl: ['Haar kind is ziek.'] }),
  s('y17', 'Nos kas ta serka.', 'Ons huis is dichtbij.', 'dagelijks', ['bezit', 'pronomen', 'ta']),
  s('y18', 'Boso outo ta karu.', 'Jullie auto is duur.', 'winkelen', ['bezit', 'pronomen', 'ta']),
  s('y19', 'Maria i su mama ta bin.', 'Maria en haar moeder komen.', 'kennismaken', ['bezit', 'i', 'ta']),
  // tabata
  s('y20', 'Mi tabata kansá.', 'Ik was moe.', 'tijd', ['tabata']),
  s('y21', 'E wega tabata bon.', 'De wedstrijd was goed.', 'voetbal', ['tabata', 'lidwoord']),
  s('y22', 'Mi tabata traha ayera.', 'Ik was gisteren aan het werk.', 'tijd', ['tabata']),
  s('y23', 'E kuminda tabata masha dushi.', 'Het eten was heel lekker.', 'eten', ['tabata', 'lidwoord']),
  s('y24', 'Kiko bo tabata hasi?', 'Wat was je aan het doen?', 'tijd', ['tabata', 'kiko']),
  // kon
  s('y25', 'Kon bo ta?', 'Hoe gaat het met je?', 'kennismaken', ['kon', 'ta']),
  s('y26', 'Kon mi por bai playa?', 'Hoe kom ik bij het strand?', 'vakantie', ['kon', 'por']),
  s('y27', 'Kon e kuminda tabata?', 'Hoe was het eten?', 'restaurant', ['kon', 'lidwoord', 'tabata']),
  s('y28', 'Kon bo a bin aki?', 'Hoe ben je hier gekomen?', 'vakantie', ['kon', 'a']),
  // kaba
  s('y29', 'E bùs a bai kaba.', 'De bus is al weg.', 'vakantie', ['kaba', 'lidwoord', 'a']),
  s('y30', 'Bo a kaba?', 'Ben je klaar?', 'dagelijks', ['kaba', 'a']),
  s('y31', 'Mi no a kome ainda.', 'Ik heb nog niet gegeten.', 'tijd', ['no', 'a']),
  s('y32', 'Nos a paga kaba.', 'We hebben al betaald.', 'restaurant', ['kaba', 'pronomen', 'a']),
  s('y33', 'E wega a kaba.', 'De wedstrijd is afgelopen.', 'voetbal', ['kaba', 'lidwoord', 'a']),
  // sa
  s('y34', 'Mi sa landa.', 'Ik kan zwemmen.', 'vakantie', ['sa'], { review: true, note: 'Sa + werkwoord = weten hoe / kunnen.' }),
  s('y35', 'Mi sa bai playa djadumingu.', 'Op zondag ga ik meestal naar het strand.', 'vakantie', ['sa'], { review: true, note: 'Sa als gewoonte; laten controleren.' }),
  s('y36', 'Bo sa unda e playa ta?', 'Weet jij waar het strand is?', 'vakantie', ['sa', 'unda', 'lidwoord', 'ta']),
  s('y37', 'Mi no sa kon e yama.', 'Ik weet niet hoe hij heet.', 'kennismaken', ['sa', 'no', 'kon']),
  // tin ku
  s('y38', 'Mi tin ku bai.', 'Ik moet gaan.', 'dagelijks', ['tinku', 'tin']),
  s('y39', 'Bo tin ku paga awor.', 'Je moet nu betalen.', 'winkelen', ['tinku', 'tin']),
  s('y40', 'Nos tin ku traha mañan.', 'Wij moeten morgen werken.', 'tijd', ['tinku', 'tin', 'pronomen']),
  s('y41', 'Bo no tin ku bin.', 'Je hoeft niet te komen.', 'dagelijks', ['tinku', 'tin', 'no']),
  // ku
  s('y42', 'Mi ta bai ku mi amigu.', 'Ik ga met mijn vriend.', 'dagelijks', ['ku', 'ta']),
  s('y43', 'Un kòfi ku lechi, por fabor.', 'Een koffie met melk, alstublieft.', 'restaurant', ['ku', 'lidwoord']),
  s('y44', 'Mi ta papia ku bo.', 'Ik praat met jou.', 'dagelijks', ['ku', 'ta']),
  s('y45', 'Mi ta kome ku mi famia.', 'Ik eet met mijn familie.', 'eten', ['ku', 'ta']),
  // pa
  s('y46', 'Esaki ta pa bo.', 'Dit is voor jou.', 'winkelen', ['pa', 'ta']),
  s('y47', 'Mi a bin pa traha.', 'Ik ben gekomen om te werken.', 'dagelijks', ['pa', 'a']),
  s('y48', 'Masha danki pa e kuminda.', 'Heel erg bedankt voor het eten.', 'restaurant', ['pa', 'lidwoord']),
  s('y49', 'Mi ta kumpra fruta pa e yunan.', 'Ik koop fruit voor de kinderen.', 'winkelen', ['pa', 'ta', 'lidwoord', 'nan']),
  // na
  s('y50', 'Mi ta biba na Hulanda.', 'Ik woon in Nederland.', 'kennismaken', ['na', 'ta']),
  s('y51', 'E ta na kas.', 'Hij is thuis.', 'dagelijks', ['na', 'ta', 'pronomen'], { altNl: ['Zij is thuis.'] }),
  s('y52', 'Nos ta na playa.', 'We zijn op het strand.', 'vakantie', ['na', 'ta', 'pronomen']),
  s('y53', 'Na Kòrsou tin hopi playa.', 'Op Curaçao zijn veel stranden.', 'vakantie', ['na', 'tin']),
  // di
  s('y54', 'E kas di mi mama ta grandi.', 'Het huis van mijn moeder is groot.', 'dagelijks', ['di', 'ta', 'lidwoord']),
  s('y55', 'Esaki ta e outo di Pedro.', 'Dit is de auto van Pedro.', 'dagelijks', ['di', 'ta', 'lidwoord']),
  s('y56', 'Un glas di awa, por fabor.', 'Een glas water, alstublieft.', 'restaurant', ['di', 'lidwoord']),
  s('y57', 'Nan ta di Hulanda.', 'Zij komen uit Nederland.', 'kennismaken', ['di', 'ta', 'pronomen']),
  // mas
  s('y58', 'Kòrsou ta mas kayente ku Hulanda.', 'Curaçao is warmer dan Nederland.', 'vakantie', ['mas', 'ku', 'ta']),
  s('y59', 'Esaki ta mas barata ku esei.', 'Dit is goedkoper dan dat.', 'winkelen', ['mas', 'ku', 'ta']),
  s('y60', 'Mi ke mas awa, por fabor.', 'Ik wil meer water, alstublieft.', 'restaurant', ['mas', 'ke']),
  s('y61', 'E outo ta mas karu ku e bùs.', 'De auto is duurder dan de bus.', 'winkelen', ['mas', 'ku', 'ta', 'lidwoord']),
  s('y62', 'E playa aki ta e mas bunita.', 'Dit strand is het mooiste.', 'vakantie', ['mas', 'ta', 'lidwoord'], { review: true, note: 'Overtreffende trap; controleren of "esun mas bunita" gebruikelijker is.' }),
  // gebiedende wijs
  s('y63', 'Bin aki!', 'Kom hier!', 'dagelijks', ['gebiedend']),
  s('y64', 'Wak e laman!', 'Kijk naar de zee!', 'vakantie', ['gebiedend', 'lidwoord']),
  s('y65', 'No bai!', 'Ga niet!', 'dagelijks', ['gebiedend', 'no']),
  s('y66', 'Ban bai!', 'Laten we gaan!', 'dagelijks', ['gebiedend']),
  s('y67', 'Sinta, por fabor.', 'Ga zitten, alstublieft.', 'restaurant', ['gebiedend']),

  // ── Uitbreiding 5: zinsbouw ─────────────────────────────
  // woordvolgorde
  s('z1', 'Mi ta kome piská na playa.', 'Ik eet vis op het strand.', 'eten', ['volgorde', 'ta', 'na']),
  s('z2', 'Ayera mi a kumpra pan.', 'Gisteren heb ik brood gekocht.', 'tijd', ['volgorde', 'a'], { altNl: ['Ik heb gisteren brood gekocht.'] }),
  s('z3', 'Mi no a kome piská.', 'Ik heb geen vis gegeten.', 'eten', ['volgorde', 'no', 'a']),
  s('z4', 'Nos ta bai Punda ku nos amigunan.', 'Wij gaan met onze vrienden naar Punda.', 'vakantie', ['volgorde', 'ta', 'ku', 'pronomen', 'nan']),
  s('z5', 'Mi mama ta traha na kas.', 'Mijn moeder werkt thuis.', 'dagelijks', ['volgorde', 'ta', 'na']),
  // ja/nee-vragen
  s('z6', 'Bo tin hamber?', 'Heb je honger?', 'eten', ['vraagzin', 'tin']),
  s('z7', 'Bo a kome kaba?', 'Heb je al gegeten?', 'tijd', ['vraagzin', 'a', 'kaba']),
  s('z8', 'Bo ke bai ku nos?', 'Wil je met ons mee?', 'dagelijks', ['vraagzin', 'ke', 'ku', 'pronomen']),
  s('z9', 'Bo ta kansá?', 'Ben je moe?', 'dagelijks', ['vraagzin', 'ta']),
  // bijvoeglijk naamwoord
  s('z10', 'Mi ke un serbes friu.', 'Ik wil een koud biertje.', 'restaurant', ['bijvnw', 'ke', 'lidwoord']),
  s('z11', 'Nan tin un kas grandi.', 'Zij hebben een groot huis.', 'dagelijks', ['bijvnw', 'tin', 'lidwoord', 'pronomen']),
  s('z12', 'E tin un outo blanku.', 'Hij heeft een witte auto.', 'dagelijks', ['bijvnw', 'tin', 'lidwoord'], { altNl: ['Zij heeft een witte auto.'] }),
  s('z13', 'Kòrsou tin playanan bunita.', 'Curaçao heeft mooie stranden.', 'vakantie', ['bijvnw', 'tin', 'nan']),
  // aanwijzend
  s('z14', 'Mi ke esaki.', 'Ik wil dit.', 'winkelen', ['aanwijzend', 'ke']),
  s('z15', 'E kas aki ta mi kas.', 'Dit huis is mijn huis.', 'dagelijks', ['aanwijzend', 'ta', 'lidwoord']),
  s('z16', 'Kuantu e buki ei ta kosta?', 'Hoeveel kost dat boek?', 'winkelen', ['aanwijzend', 'kuantu', 'ta', 'lidwoord']),
  s('z17', 'Esei ta karu.', 'Dat is duur.', 'winkelen', ['aanwijzend', 'ta']),
  // tijdwoorden
  s('z18', 'Ayera nos a bai playa.', 'Gisteren zijn we naar het strand gegaan.', 'tijd', ['tijdwoord', 'a', 'pronomen']),
  s('z19', 'Mi ta traha awe.', 'Ik werk vandaag.', 'tijd', ['tijdwoord', 'ta']),
  s('z20', 'Mañan lo nos bai playa.', 'Morgen gaan we naar het strand.', 'tijd', ['tijdwoord', 'lo', 'pronomen']),
  s('z21', 'Awor mi tin hamber.', 'Nu heb ik honger.', 'tijd', ['tijdwoord', 'tin']),
  // ku = die / dat
  s('z22', 'Mi sa ku bo ta kansá.', 'Ik weet dat je moe bent.', 'dagelijks', ['kuzin', 'sa', 'ta']),
  s('z23', 'Mi ta kere ku e ta bin.', 'Ik denk dat hij komt.', 'dagelijks', ['kuzin', 'ta'], { altNl: ['Ik denk dat zij komt.', 'Ik geloof dat hij komt.'] }),
  s('z24', 'E hende ku ta biba aki ta mi amigu.', 'De persoon die hier woont is mijn vriend.', 'kennismaken', ['kuzin', 'ta', 'lidwoord']),
  s('z25', 'Mi ta spera ku bo ta bon.', 'Ik hoop dat het goed met je gaat.', 'kennismaken', ['kuzin', 'ta']),
  // si
  s('z26', 'Si bo ke, nos por bai.', 'Als je wilt, kunnen we gaan.', 'dagelijks', ['si', 'ke', 'por', 'pronomen']),
  s('z27', 'Si bo tin hamber, bo por kome.', 'Als je honger hebt, kun je eten.', 'eten', ['si', 'tin', 'por']),
  s('z28', 'Si mi tin plaka, lo mi kumpra un outo.', 'Als ik geld heb, koop ik een auto.', 'winkelen', ['si', 'tin', 'lo', 'lidwoord']),
  // ora
  s('z29', 'Ora mi tabata chikí, mi tabata biba na Hulanda.', 'Toen ik klein was, woonde ik in Nederland.', 'tijd', ['ora', 'tabata', 'na']),
  s('z30', 'Ora bo yega, yama mi.', 'Bel me wanneer je aankomt.', 'dagelijks', ['ora', 'gebiedend']),
  s('z31', 'Ora mi ta kansá, mi ta drumi.', 'Als ik moe ben, ga ik slapen.', 'dagelijks', ['ora', 'ta']),
  s('z32', 'Ki ora ta?', 'Hoe laat is het?', 'tijd', ['ora', 'ta']),
  // no … nada / nunka
  s('z33', 'Mi no tin nada.', 'Ik heb niets.', 'dagelijks', ['nada', 'no', 'tin']),
  s('z34', 'Mi no a kome nada.', 'Ik heb niets gegeten.', 'eten', ['nada', 'no', 'a']),
  s('z35', 'Mi no ta bebe serbes nunka.', 'Ik drink nooit bier.', 'restaurant', ['nada', 'no', 'ta']),
  s('z36', 'Mi no sa nada.', 'Ik weet niets.', 'dagelijks', ['nada', 'no', 'sa']),
  // tambe / tampoko
  s('z37', 'Ami tambe!', 'Ik ook!', 'kennismaken', ['tambe']),
  s('z38', 'Mi ke un serbes tambe.', 'Ik wil ook een biertje.', 'restaurant', ['tambe', 'ke', 'lidwoord']),
  s('z39', 'Mi no sa tampoko.', 'Ik weet het ook niet.', 'dagelijks', ['tambe', 'no', 'sa']),
  s('z40', 'Ami tampoko.', 'Ik ook niet.', 'kennismaken', ['tambe'])

];

export const sentenceById = Object.fromEntries(sentences.map((x) => [x.id, x])) as Record<string, Sentence>;
