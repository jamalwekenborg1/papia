import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { categoryById, conversationById, grammarById, lessonById, lessons, responseById, sentenceById, wordById } from '../data';
import { AudioButton } from '../components/AudioPlayer';
import PageHeader from '../components/PageHeader';
import QuestionRunner from '../components/QuestionRunner';
import ReviewFlag from '../components/ReviewFlag';
import { lessonSession } from '../lib/questions';
import { useProgress } from '../state/ProgressContext';

export default function LessonPage() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const lesson = lessonById[id];
  const { completeLesson } = useProgress();
  const [stage, setStage] = useState<'intro' | 'quiz'>('intro');
  const [run, setRun] = useState(0);
  const questions = useMemo(() => (lesson ? lessonSession(lesson) : []), [lesson, run]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) {
    return (
      <div className="pt-10 text-center">
        <p>Les niet gevonden.</p>
        <Link to="/lessen" className="btn-primary mt-4">Naar lessen</Link>
      </div>
    );
  }

  const cat = categoryById[lesson.category];
  const idx = lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = lessons[idx + 1];
  const conv = lesson.conversation ? conversationById[lesson.conversation] : undefined;

  if (stage === 'quiz') {
    return (
      <QuestionRunner
        key={run}
        title={lesson.title}
        questions={questions}
        onExit={() => nav('/lessen')}
        onRestart={() => setRun((r) => r + 1)}
        onFinish={(s) => completeLesson(lesson.id, s.total ? Math.round((s.correct / s.total) * 100) : 0)}
        finishExtra={() => (
          <div className="mt-6 grid gap-3 text-left">
            <p className="text-center text-sm font-semibold text-lagoon-700">+20 XP lesbonus</p>
            {conv && (
              <Link to={`/gesprekken/${conv.id}`} className="card flex items-center gap-3 !p-4">
                <span className="text-2xl">{conv.emoji}</span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold uppercase text-sea-600">Oefen het gesprek</span>
                  <span className="font-semibold">{conv.title}</span>
                </span>
              </Link>
            )}
            {nextLesson && (
              <Link to={`/les/${nextLesson.id}`} onClick={() => setStage('intro')} className="card flex items-center gap-3 !p-4" data-testid="next-lesson">
                <span className="text-2xl">➡️</span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold uppercase text-lagoon-600">Volgende les</span>
                  <span className="font-semibold">{nextLesson.title}</span>
                </span>
              </Link>
            )}
          </div>
        )}
      />
    );
  }

  return (
    <div>
      <PageHeader title={lesson.title} subtitle={`Les ${idx + 1} · ${cat.emoji} ${cat.title}`} back="/lessen" />
      <p className="text-slate-600">{lesson.description}</p>

      {lesson.grammar.map((g) => {
        const t = grammarById[g];
        return (
          <section key={g} className="card mt-5 border-l-4 border-amber-400">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-600">Nieuwe grammatica</p>
            <h2 className="mt-1 text-2xl font-bold">
              {t.title} <span className="text-base font-medium text-slate-500">= {t.meaning}</span>
            </h2>
            <p className="mt-2 text-slate-700">{t.explanation}</p>
            <div className="mt-3 rounded-2xl bg-amber-50 p-3 text-amber-900">
              <span className="font-semibold">💡 Ezelsbruggetje: </span>
              {t.mnemonic}
            </div>
            <ul className="mt-3 grid gap-1.5">
              {t.examples.slice(0, 2).map((e) => (
                <li key={e.pap}>
                  <span className="font-semibold text-lagoon-800">{e.pap}</span> <span className="text-slate-500">– {e.nl}</span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="card mt-5">
        <h2 className="text-lg font-bold">Nieuwe woorden</h2>
        <ul className="mt-3 divide-y divide-slate-100">
          {lesson.words.map((wid) => {
            const w = wordById[wid];
            return (
              <li key={wid} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-lagoon-800">
                    {w.pap} <ReviewFlag show={w.review} note={w.note} small />
                  </p>
                  <p className="text-sm text-slate-500">{w.nl}</p>
                </div>
                <AudioButton src={w.audio} />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card mt-5">
        <h2 className="text-lg font-bold">Voorbeeldzinnen</h2>
        <ul className="mt-3 grid gap-3">
          {lesson.sentences.map((sid) => {
            const s = sentenceById[sid];
            return (
              <li key={sid} className="flex items-start gap-3">
                <div className="flex-1">
                  <p className="font-semibold">
                    {s.pap} <ReviewFlag show={s.review} note={s.note} small />
                  </p>
                  <p className="text-sm text-slate-500">{s.nl}</p>
                </div>
                <AudioButton src={s.audio} />
              </li>
            );
          })}
        </ul>
      </section>

      {!!lesson.responses?.length && (
        <section className="card mt-5" data-testid="lesson-responses">
          <h2 className="text-lg font-bold">💬 Zo reageer je</h2>
          <p className="text-sm text-slate-500">Wat iemand zegt – en wat jij terugzegt.</p>
          <ul className="mt-3 grid gap-3">
            {lesson.responses.map((rid) => {
              const r = responseById[rid];
              return (
                <li key={rid} className="grid gap-1.5">
                  <div className="max-w-[90%] justify-self-start rounded-2xl rounded-bl-md bg-slate-100 px-3 py-2">
                    <p className="font-semibold">{r.prompt}</p>
                    <p className="text-xs text-slate-500">{r.promptNl}</p>
                  </div>
                  <div className="max-w-[90%] justify-self-end rounded-2xl rounded-br-md bg-lagoon-600 px-3 py-2 text-white">
                    <p className="font-semibold">
                      {r.reply} <ReviewFlag show={r.review} note={r.note} small />
                    </p>
                    <p className="text-xs text-lagoon-50/90">{r.replyNl}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="sticky bottom-4 mt-6">
        <button className="btn-primary w-full py-4 text-lg shadow-lg" onClick={() => setStage('quiz')} data-testid="start-lesson">
          Start oefeningen ({questions.length})
        </button>
      </div>
    </div>
  );
}
