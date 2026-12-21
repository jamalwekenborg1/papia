import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { grammarById, grammarJudgments, grammarQuestions, grammarTopics, grammarTransforms, lessons, sentences, type GrammarId } from '../data';
import { AudioButton } from '../components/AudioPlayer';
import PageHeader from '../components/PageHeader';
import QuestionRunner from '../components/QuestionRunner';
import ReviewFlag from '../components/ReviewFlag';
import { buildFromSentence, grammarTopicQuiz, mcFromSentence } from '../lib/questions';
import { sample } from '../lib/random';
import { useProgress } from '../state/ProgressContext';

export default function GrammarDetail() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const g = grammarById[id as GrammarId];
  const { learnedGrammar, progress, markGrammar } = useProgress();
  const [quiz, setQuiz] = useState(0);

  if (!g) {
    return (
      <div className="pt-10 text-center">
        <p>Onderwerp niet gevonden.</p>
        <Link to="/grammatica" className="btn-primary mt-4">Terug</Link>
      </div>
    );
  }

  const fromLesson = lessons.find((l) => l.grammar.includes(g.id));
  const lessonDone = fromLesson ? !!progress.completedLessons[fromLesson.id] : false;
  const studied = progress.studiedGrammar.includes(g.id);
  const examples = sentences.filter((s) => s.grammar.includes(g.id)).slice(0, 6);
  const idx = grammarTopics.findIndex((t) => t.id === g.id);
  const nextTopic = grammarTopics[idx + 1];
  const counts = {
    fill: grammarQuestions.filter((q) => q.grammar === g.id).length,
    judge: grammarJudgments.filter((q) => q.grammar === g.id).length,
    transform: grammarTransforms.filter((q) => q.grammar === g.id).length
  };

  if (quiz > 0) {
    const qs = [
      ...grammarTopicQuiz(g.id),
      ...sample(sentences.filter((s) => s.grammar.includes(g.id)), 2).map((s, i) => (i % 2 ? buildFromSentence(s) : mcFromSentence(s, 'nl-pap')))
    ];
    return (
      <QuestionRunner
        key={quiz}
        title={`Grammatica: ${g.title}`}
        questions={qs}
        onExit={() => setQuiz(0)}
        onRestart={() => setQuiz((q) => q + 1)}
        onFinish={(s) => s.correct / Math.max(1, s.total) >= 0.6 && markGrammar(g.id, true)}
      />
    );
  }

  return (
    <div>
      <PageHeader title={g.title} subtitle={g.meaning} back="/grammatica" />
      <section className="card">
        <p className="leading-relaxed text-slate-700">{g.explanation}</p>
        {g.tip && <p className="mt-3 rounded-2xl bg-sea-50 p-3 text-sm text-sea-900">ℹ️ {g.tip}</p>}
      </section>
      <section className="mt-4 rounded-3xl bg-gradient-to-br from-amber-50 to-amber-100 p-5 ring-1 ring-amber-200">
        <p className="text-xs font-bold uppercase tracking-wide text-amber-700">💡 Ezelsbruggetje</p>
        <p className="mt-1 text-lg font-semibold text-amber-950" data-testid="mnemonic">
          {g.mnemonic}
        </p>
      </section>
      <section className="card mt-4">
        <h2 className="font-bold">Voorbeelden</h2>
        <ul className="mt-3 grid gap-3">
          {[...g.examples, ...examples.filter((s) => !g.examples.some((e) => e.pap === s.pap))].map((e) => (
            <li key={e.pap} className="flex items-start gap-3">
              <div className="flex-1">
                <p className="font-semibold text-lagoon-800">
                  {e.pap} <ReviewFlag show={e.review} small />
                </p>
                <p className="text-sm text-slate-500">{e.nl}</p>
              </div>
              <AudioButton src={e.audio} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-5 grid gap-3">
        <button className="btn-primary" onClick={() => setQuiz(1)} data-testid="grammar-quiz">
          Oefen {g.title}
        </button>
        <p className="-mt-1 text-center text-xs text-slate-500">
          {counts.fill} invulvragen · {counts.judge} goed/fout · {counts.transform} ombouwen · 1 ezelsbruggetje
        </p>
        <button
          className="btn-ghost"
          onClick={() => markGrammar(g.id, !studied)}
          disabled={lessonDone}
          data-testid="grammar-learned"
        >
          {lessonDone
            ? '✓ Geleerd via les'
            : studied
              ? '✓ Gemarkeerd als geleerd (tik om te wissen)'
              : 'Markeer als geleerd'}
        </button>
        <p className="text-center text-xs text-slate-500">
          {learnedGrammar.has(g.id)
            ? 'Dit onderwerp telt mee in de herhalingsmodus.'
            : 'Pas na het leren telt dit onderwerp mee in de herhalingsmodus.'}
        </p>
        {nextTopic && (
          <button className="btn text-lagoon-700" onClick={() => nav(`/grammatica/${nextTopic.id}`)}>
            Volgende: {nextTopic.title} →
          </button>
        )}
      </div>
    </div>
  );
}
