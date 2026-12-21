import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { conversationById } from '../data';
import AudioPlayer, { AudioButton } from '../components/AudioPlayer';
import PageHeader from '../components/PageHeader';
import ChatPlay from '../components/ChatPlay';
import QuestionRunner from '../components/QuestionRunner';
import { orderFromConversation } from '../lib/questions';
import ReviewFlag from '../components/ReviewFlag';
import { useProgress } from '../state/ProgressContext';

const ME = 'Jij';

export default function ConversationDetail() {
  const { id = '' } = useParams();
  const c = conversationById[id];
  const { progress, finishConversation } = useProgress();
  const [showNl, setShowNl] = useState(true);
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState(0);
  const [ordering, setOrdering] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!c) {
    return (
      <div className="pt-10 text-center">
        <p>Gesprek niet gevonden.</p>
        <Link to="/gesprekken" className="btn-primary mt-4">Terug</Link>
      </div>
    );
  }

  if (ordering > 0) {
    const n = c.lines.length;
    const qs = [orderFromConversation(c, Math.min(4, n)), orderFromConversation(c, Math.min(5, n)), orderFromConversation(c, n)];
    return (
      <QuestionRunner
        key={ordering}
        title={c.title}
        questions={qs}
        onExit={() => setOrdering(0)}
        onRestart={() => setOrdering((o) => o + 1)}
        onFinish={() => finishConversation(c.id)}
      />
    );
  }

  if (playing > 0) {
    return (
      <ChatPlay
        key={playing}
        conversation={c}
        onExit={() => setPlaying(0)}
        onDone={() => finishConversation(c.id)}
      />
    );
  }

  const done = progress.conversationsDone.includes(c.id);
  return (
    <div>
      <PageHeader title={c.title} subtitle={c.situation} back="/gesprekken" />
      {c.audio && <AudioPlayer src={c.audio} title="Hele gesprek" />}

      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={() => setShowNl((s) => !s)} className={`chip ${showNl ? 'bg-sea-600 text-white ring-sea-600' : 'bg-white ring-slate-200'}`} data-testid="toggle-nl">
          Vertaling {showNl ? 'aan' : 'uit'}
        </button>
        <button
          onClick={() => {
            setPractice((p) => !p);
            setRevealed(new Set());
          }}
          className={`chip ${practice ? 'bg-lagoon-600 text-white ring-lagoon-600' : 'bg-white ring-slate-200'}`}
          data-testid="toggle-practice"
        >
          Oefenmodus {practice ? 'aan' : 'uit'}
        </button>
      </div>
      {practice && <p className="mt-2 text-sm text-slate-500">Bedenk zelf wat jij zegt en tik dan op je tekstballon.</p>}

      <ol className="mt-4 grid gap-3">
        {c.lines.map((l, i) => {
          const me = l.speaker === ME;
          const hidden = practice && me && !revealed.has(i);
          return (
            <li key={i} className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-3xl px-4 py-3 shadow-sm ${me ? 'rounded-br-md bg-lagoon-600 text-white' : 'rounded-bl-md bg-white ring-1 ring-slate-900/5'}`}
                onClick={() => hidden && setRevealed((r) => new Set(r).add(i))}
                role={hidden ? 'button' : undefined}
                data-testid={hidden ? 'hidden-line' : 'line'}
              >
                <p className={`text-xs font-semibold ${me ? 'text-lagoon-100' : 'text-sea-600'}`}>{l.speaker}</p>
                {hidden ? (
                  <>
                    <p className="font-semibold italic opacity-90">Tik om te tonen…</p>
                    <p className="text-sm opacity-80">{l.nl}</p>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      <p className="flex-1 text-[17px] font-semibold">{l.pap}</p>
                      <AudioButton src={l.audio} className="h-8 w-8" />
                    </div>
                    {showNl && <p className={`mt-0.5 text-sm ${me ? 'text-lagoon-50/90' : 'text-slate-500'}`}>{l.nl}</p>}
                    {l.review && (
                      <div className="mt-1">
                        <ReviewFlag show note={l.note} small />
                      </div>
                    )}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 grid gap-3">
        <button className="btn-sea py-4 text-lg" onClick={() => setPlaying((p) => p + 1)} data-testid="conversation-play">
          💬 Speel het gesprek
        </button>
        <p className="-mt-1 text-center text-xs text-slate-500">De ander praat, jij kiest steeds wat je terugzegt.</p>
        <button className="btn-ghost" onClick={() => setOrdering((o) => o + 1)} data-testid="conversation-order">
          🔀 Zet het gesprek op volgorde
        </button>
        <button
          className="btn-primary"
          onClick={() => {
            finishConversation(c.id);
            setFinished(true);
          }}
          data-testid="conversation-done"
          disabled={finished}
        >
          {finished ? '✓ Opgeslagen' : done ? 'Nog eens doorgenomen' : 'Gesprek afgerond (+15 XP)'}
        </button>
      </div>
    </div>
  );
}
