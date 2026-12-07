import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { KIND_LABEL, makeQuiz, type QuizQuestion, type QuizScope } from '../lib/quiz';

const LETTERS = ['A', 'B', 'C', 'D'];

/** Quiz à choix multiples : une question à la fois, correction immédiate, bilan à la fin. */
export function SkillQuiz({ title, scope, onClose }: { title: string; scope: QuizScope; onClose: () => void }) {
  const { setConceptStatus } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => makeQuiz(scope));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [marked, setMarked] = useState(false);

  const done = i >= questions.length;
  const q = questions[i];
  const score = answers.filter(Boolean).length;

  const choose = useCallback(
    (n: number) => {
      if (picked !== null || !q) return;
      const ok = n === q.correct;
      setPicked(n);
      setAnswers((a) => [...a, ok]);
      setStreak((s) => (ok ? s + 1 : 0));
    },
    [picked, q],
  );
  const next = useCallback(() => {
    setI((n) => n + 1);
    setPicked(null);
  }, []);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  // Clavier : 1-4 ou A-D pour répondre, Entrée pour continuer, Échap pour fermer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (done) return;
      const n = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (picked === null && n >= 0 && n < (q?.options.length ?? 0)) choose(n);
      else if (picked !== null && e.key === 'Enter') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, choose, next, picked, done, q]);

  const restart = () => {
    setQuestions(makeQuiz(scope));
    setI(0);
    setPicked(null);
    setAnswers([]);
    setStreak(0);
    setMarked(false);
  };

  const missed = questions.filter((_, n) => answers[n] === false);
  const toReview = [...new Map(missed.map((m) => [m.concept, m.conceptTitle])).entries()];
  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup quiz" role="dialog" aria-modal="true" aria-labelledby="quiz-title" tabIndex={-1} ref={ref}>
        <button className="popup-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <div className="popup-eyebrow">🎯 Tester vos compétences</div>
        <h2 id="quiz-title" className="quiz-title">
          {title}
        </h2>

        {!questions.length && <p className="muted">Pas encore assez de contenu pour un quiz ici.</p>}

        {!done && q && (
          <div className="quiz-body">
            <div className="quiz-top">
              <div className="quiz-dots" aria-label={`Question ${i + 1} sur ${questions.length}`}>
                {questions.map((x, n) => (
                  <span key={x.id} className={n < answers.length ? (answers[n] ? 'd-ok' : 'd-revoir') : n === i ? 'd-now' : ''} />
                ))}
              </div>
              <span className="quiz-streak" aria-live="polite">
                {streak >= 2 && `🔥 ${streak} d'affilée`} <b>{score}</b> / {questions.length}
              </span>
            </div>

            <div className="quiz-q">
              <span className="cpop-label">
                {KIND_LABEL[q.kind].icon} {KIND_LABEL[q.kind].label} · {KIND_LABEL[q.kind].ask}
              </span>
              <p className={q.kind === 'entretien' ? '' : 'quiz-q-quote'}>{q.prompt}</p>
            </div>

            <div className="mcq" role="group" aria-label="Choix">
              {q.options.map((o, n) => {
                const state = picked === null ? '' : n === q.correct ? ' right' : n === picked ? ' wrong' : ' dim';
                return (
                  <button key={o} className={`mcq-opt${state}`} onClick={() => choose(n)} disabled={picked !== null}>
                    <span className="mcq-letter">{picked !== null && n === q.correct ? '✓' : picked === n ? '✗' : LETTERS[n]}</span>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className={`mcq-feedback ${picked === q.correct ? 'ok' : 'ko'}`}>
                <b>{picked === q.correct ? 'Bonne réponse !' : 'Pas tout à fait.'}</b>
                <p>{q.explain}</p>
                <div className="row wrap">
                  <Link to={`/concept/${q.concept}`} className="small">
                    Revoir la fiche « {q.conceptTitle} »
                  </Link>
                  <span className="grow" />
                  <button className="btn btn-chapter" onClick={next} autoFocus>
                    {i + 1 < questions.length ? 'Suivante →' : 'Voir mon score'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {done && questions.length > 0 && (
          <div className="quiz-end">
            <div className={`quiz-score ${pct >= 75 ? 'v-solide' : pct >= 50 ? 'v-partiel' : 'v-faible'}`}>
              <div className="ring" style={{ ['--p' as string]: pct }}>
                <span>{pct}%</span>
              </div>
              <div className="grow">
                <b>{pct >= 75 ? 'Excellent !' : pct >= 50 ? 'Pas mal, encore un effort.' : 'À retravailler.'}</b>
                <p>
                  {score} bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''} sur {questions.length}.
                </p>
              </div>
            </div>
            {toReview.length > 0 && (
              <div className="quiz-review">
                <span className="small strong">À revoir :</span>
                {toReview.map(([slug, t]) => (
                  <Link key={slug} to={`/concept/${slug}`} className="chip">
                    {t}
                  </Link>
                ))}
                <button
                  className="btn"
                  disabled={marked}
                  onClick={() => {
                    toReview.forEach(([slug]) => setConceptStatus(slug, 'a-revoir'));
                    setMarked(true);
                  }}
                >
                  {marked ? '✓ Marqués « À revoir »' : 'Les marquer « À revoir »'}
                </button>
              </div>
            )}
            <div className="row wrap quiz-actions">
              <span className="grow" />
              <button className="btn" onClick={restart}>
                Nouveau quiz
              </button>
              <button className="btn btn-chapter" onClick={onClose}>
                Terminer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
