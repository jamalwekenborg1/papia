import { Link } from 'react-router-dom';
import { conversationById } from '../data';
import { AudioButton } from '../components/AudioPlayer';
import Icon from '../components/Icon';
import PageHeader from '../components/PageHeader';
import ReviewFlag from '../components/ReviewFlag';
import { useProgress } from '../state/ProgressContext';

interface Phrase {
  pap: string;
  nl: string;
  review?: boolean;
  audio?: string;
}

/**
 * De bouwstenen van een gesprek, in de volgorde waarin je ze gebruikt.
 * (Audio kun je hier per zin toevoegen met audio: 'audio/...mp3'.)
 */
const steps: { title: string; emoji: string; tip: string; phrases: Phrase[] }[] = [
  {
    title: '1. Openen',
    emoji: '👋',
    tip: 'Begroet altijd eerst – ook in een winkel of bus. Kies de groet bij het tijdstip.',
    phrases: [
      { pap: 'Bon dia!', nl: 'Goedemorgen! (tot ± 12 uur)' },
      { pap: 'Bon tardi!', nl: 'Goedemiddag! (middag)' },
      { pap: 'Bon nochi!', nl: 'Goedenavond! (avond)' },
      { pap: 'Despensa…', nl: 'Pardon… (om iemand aan te spreken)' }
    ]
  },
  {
    title: '2. Vragen hoe het gaat',
    emoji: '🙂',
    tip: 'Na de groet volgt bijna altijd de vraag hoe het gaat.',
    phrases: [
      { pap: 'Kon ta bai?', nl: 'Hoe gaat het?' },
      { pap: 'Kon ta?', nl: 'Hoe is het? (korter)' },
      { pap: 'Kon bo ta?', nl: 'Hoe gaat het met jou?' },
      { pap: 'Kiko ta pasa?', nl: 'Hoe is het? / Wat is er? (informeel)' }
    ]
  },
  {
    title: '3. Antwoorden',
    emoji: '💬',
    tip: 'Kort antwoorden is heel normaal. "Danki" maakt het beleefd.',
    phrases: [
      { pap: 'Mi ta bon, danki.', nl: 'Het gaat goed, dank je.' },
      { pap: 'Bon, danki.', nl: 'Goed, dank je.' },
      { pap: 'Masha bon!', nl: 'Heel goed!' },
      { pap: 'Nada, tur kos bon.', nl: 'Niks bijzonders, alles goed.' }
    ]
  },
  {
    title: '4. Terugvragen',
    emoji: '🔁',
    tip: 'De gouden regel: vraag het terug! Met "I bo?" houd je het gesprek gaande.',
    phrases: [
      { pap: 'I bo?', nl: 'En jij? / En met jou?' },
      { pap: 'Ami tambe ta bon.', nl: 'Met mij gaat het ook goed.' },
      { pap: 'Mi tambe!', nl: 'Ik ook!' }
    ]
  },
  {
    title: '5. Doorvragen en reageren',
    emoji: '🤔',
    tip: 'Laat merken dat je luistert en stel een vervolgvraag.',
    phrases: [
      { pap: 'Di bèrdat?', nl: 'Echt waar?' },
      { pap: 'Ta bèrdat.', nl: 'Dat is waar.' },
      { pap: 'Di unda bo ta?', nl: 'Waar kom je vandaan?' },
      { pap: 'Bo gusta Kòrsou?', nl: 'Vind je Curaçao leuk?' },
      { pap: 'Kuantu dia bo ta keda?', nl: 'Hoeveel dagen blijf je?' }
    ]
  },
  {
    title: '6. Als je het niet begrijpt',
    emoji: '🆘',
    tip: 'Geen probleem – mensen waarderen het dat je Papiamentu probeert.',
    phrases: [
      { pap: 'Mi no ta komprondé.', nl: 'Ik begrijp het niet.' },
      { pap: 'Kiko bo a bisa?', nl: 'Wat zei je?' },
      { pap: 'Bo por bisa esei atrobe?', nl: 'Kun je dat nog een keer zeggen?' },
      { pap: 'Bo por papia mas pokopoko?', nl: 'Kun je langzamer praten?', review: true },
      { pap: 'Kiko esei ke men?', nl: 'Wat betekent dat?' }
    ]
  },
  {
    title: '7. Afsluiten',
    emoji: '🌅',
    tip: 'Sluit vriendelijk af en wens de ander iets toe.',
    phrases: [
      { pap: 'Ayó!', nl: 'Dag! / Doei!' },
      { pap: 'Te mañan!', nl: 'Tot morgen!' },
      { pap: 'Pasa un bon dia!', nl: 'Fijne dag!' },
      { pap: 'Danki, bo tambe!', nl: 'Dank je, jij ook!' }
    ]
  }
];

const practiceConversations = ['c-straat', 'c-smalltalk', 'c-nietbegrijpen', 'c-afspreken', 'c-feest', 'c-familie', 'c-dokter', 'c-kennismaking'];

export default function ConversationBasicsPage() {
  const { progress } = useProgress();
  return (
    <div>
      <PageHeader title="Gespreksbasis" subtitle="Een gesprek beginnen en terugpraten" back="/meer" />

      <section className="rounded-3xl bg-gradient-to-br from-lagoon-500 to-sea-600 p-5 text-white shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-wide opacity-80">Zo loopt een gesprek</p>
        <p className="mt-2 text-lg font-bold leading-snug">Groeten → Hoe gaat het? → Antwoorden → “I bo?” → Doorvragen → Afsluiten</p>
        <div className="mt-4 rounded-2xl bg-white/15 p-3 text-[15px] leading-relaxed">
          <p><strong>A:</strong> Bon dia! Kon ta bai?</p>
          <p><strong>B:</strong> Mi ta bon, danki. I bo?</p>
          <p><strong>A:</strong> Ami tambe ta bon. Di unda bo ta?</p>
          <p><strong>B:</strong> Mi ta di Hulanda.</p>
          <p><strong>A:</strong> Bon biní! Pasa un bon dia!</p>
          <p><strong>B:</strong> Danki, bo tambe!</p>
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Link to="/oefen/reply" className="card !p-4 transition active:scale-[0.98]" data-testid="basics-reply">
          <div className="mb-2 inline-flex rounded-xl bg-lagoon-50 p-2 text-lagoon-600">
            <Icon name="chat" />
          </div>
          <p className="font-semibold">Wat antwoord je?</p>
          <p className="text-sm text-slate-500">Kies of typ je reactie</p>
        </Link>
        <a href="#gesprekken-oefenen" className="card !p-4 transition active:scale-[0.98]">
          <div className="mb-2 inline-flex rounded-xl bg-sea-50 p-2 text-sea-600">
            <Icon name="play" />
          </div>
          <p className="font-semibold">Speel een gesprek</p>
          <p className="text-sm text-slate-500">Jij bent aan de beurt</p>
        </a>
      </div>

      {steps.map((s) => (
        <section key={s.title} className="card mt-4">
          <h2 className="text-lg font-bold">
            {s.emoji} {s.title}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{s.tip}</p>
          <ul className="mt-3 divide-y divide-slate-100">
            {s.phrases.map((p) => (
              <li key={p.pap} className="flex items-center gap-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-lagoon-800">
                    {p.pap} <ReviewFlag show={p.review} small />
                  </p>
                  <p className="text-sm text-slate-500">{p.nl}</p>
                </div>
                <AudioButton src={p.audio} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2 id="gesprekken-oefenen" className="mb-2 mt-6 scroll-mt-4 text-lg font-bold">
        Oefen een gesprek
      </h2>
      <div className="grid gap-3">
        {practiceConversations.map((id) => {
          const c = conversationById[id];
          const done = progress.conversationsDone.includes(id);
          return (
            <Link key={id} to={`/gesprekken/${id}`} className="card flex items-center gap-3 !p-4" data-testid="basics-conversation">
              <span className="text-2xl">{c.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{c.title}</span>
                <span className="block truncate text-sm text-slate-500">{c.situation}</span>
              </span>
              {done && <Icon name="check" className="h-5 w-5 text-lagoon-600" />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
