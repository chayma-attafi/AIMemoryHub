import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { evaluateAnswer, type Evaluation } from '../lib/answerCheck';
import { useProgress } from '../lib/progress';
import type { Card } from '../lib/selectors';
import { LevelTag } from './ui';

type Self = 'ok' | 'moyen' | 'revoir';
interface Result {
  card: Card;
  answer: string;
  score: number | null;
  self: Self;
}

const SELF: { id: Self; label: string }[] = [
  { id: 'ok', label: '✓ Je l’avais' },
  { id: 'moyen', label: '≈ À moitié' },
  { id: 'revoir', label: '✗ À revoir' },
];
const VERDICT = { solide: 'Solide', partiel: 'Partiel', faible: 'À retravailler' };
const TARGET = 120; // secondes : une réponse d'entretien tient en 2 minutes.

/**
 * Simulation d'entretien : une question à la fois, tu écris ta réponse,
 * elle est comparée à la réponse modèle, puis tu t'évalues toi-même.
 */
export function InterviewQuiz({ title, cards, tips, onClose }: { title: string; cards: Card[]; tips?: string[]; onClose: () => void }) {
  const { setConceptStatus } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [marked, setMarked] = useState(false);

  const done = started && i >= cards.length;
  const card = cards[i];

  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Chronomètre : tourne tant que la réponse n'est pas révélée.
  useEffect(() => {
    if (!started || done || revealed) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [started, done, revealed, i]);

  const check = () => {
    setEvaluation(evaluateAnswer(answer, card.a));
    setRevealed(true);
  };
  const skip = () => {
    setEvaluation(null);
    setRevealed(true);
  };
  const next = (self: Self) => {
    setResults((r) => [...r, { card, answer, score: evaluation?.score ?? null, self }]);
    setI((n) => n + 1);
    setAnswer('');
    setEvaluation(null);
    setRevealed(false);
    setSeconds(0);
  };
  const restart = () => {
    setI(0);
    setResults([]);
    setAnswer('');
    setEvaluation(null);
    setRevealed(false);
    setSeconds(0);
    setMarked(false);
  };

  const toReview = [...new Map(results.filter((r) => r.self === 'revoir').map((r) => [r.card.concept, r.card.conceptTitle])).entries()];
  const mm = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup quiz" role="dialog" aria-modal="true" aria-labelledby="quiz-title" tabIndex={-1} ref={ref}>
        <button className="popup-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <div className="popup-eyebrow">🎤 Simulation d'entretien</div>
        <h2 id="quiz-title" className="quiz-title">
          {title}
        </h2>

        {!started && (
          <div className="quiz-intro">
            <ol className="quiz-steps">
              <li>
                <b>1</b>Lis la question
              </li>
              <li>
                <b>2</b>Écris ta réponse comme à l'oral
              </li>
              <li>
                <b>3</b>Compare et évalue-toi
              </li>
            </ol>
            <p className="muted">
              {cards.length} question{cards.length > 1 ? 's' : ''} à ton niveau. Vise 3 ou 4 phrases et moins de 2 minutes par réponse.
            </p>
            {tips && tips.length > 0 && (
              <div className="quiz-tips">
                <span className="cpop-label">À placer dans tes réponses</span>
                <ul>
                  {tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            <button className="btn btn-chapter quiz-start" onClick={() => setStarted(true)} disabled={!cards.length}>
              {cards.length ? 'Commencer →' : 'Aucune question pour ce niveau'}
            </button>
          </div>
        )}

        {started && !done && card && (
          <div className="quiz-body">
            <div className="quiz-top">
              <div className="quiz-dots" aria-label={`Question ${i + 1} sur ${cards.length}`}>
                {cards.map((c, n) => (
                  <span key={c.id} className={n < i ? `d-${results[n]?.self}` : n === i ? 'd-now' : ''} />
                ))}
              </div>
              <span className={`quiz-time${seconds > TARGET ? ' over' : ''}`}>⏱ {mm}</span>
            </div>

            <div className="quiz-q">
              <span className="cpop-label">
                {card.conceptTitle} <LevelTag level={card.level} />
              </span>
              <p>{card.q}</p>
            </div>

            {!revealed ? (
              <>
                <textarea
                  className="quiz-answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Ta réponse, comme si tu parlais au recruteur…"
                  rows={6}
                  autoFocus
                  aria-label="Ta réponse"
                />
                <div className="row wrap quiz-actions">
                  <span className="muted small">{answer.trim() ? answer.trim().split(/\s+/).length : 0} mots</span>
                  <span className="grow" />
                  <button className="btn" onClick={skip}>
                    Je ne sais pas
                  </button>
                  <button className="btn btn-chapter" onClick={check} disabled={!answer.trim()}>
                    Évaluer ma réponse
                  </button>
                </div>
              </>
            ) : (
              <div className="quiz-result">
                {evaluation && (
                  <div className={`quiz-score v-${evaluation.verdict}`}>
                    <div className="ring" style={{ ['--p' as string]: evaluation.score }}>
                      <span>{evaluation.score}%</span>
                    </div>
                    <div className="grow">
                      <b>{VERDICT[evaluation.verdict]}</b>
                      <p>{evaluation.advice}</p>
                      <div className="terms" aria-label="Mots-clés de la réponse modèle">
                        {evaluation.terms.map((t) => (
                          <span key={t.stem} className={t.found ? 'hit' : 'miss'}>
                            {t.found ? '✓' : '○'} {t.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div className="quiz-compare">
                  {answer.trim() && (
                    <div>
                      <span className="cpop-label">Ta réponse</span>
                      <p>{answer}</p>
                    </div>
                  )}
                  <div className="model">
                    <span className="cpop-label">Réponse modèle</span>
                    <p>{card.a}</p>
                  </div>
                </div>
                <div className="quiz-self">
                  <span className="small strong">Honnêtement, tu l'avais ?</span>
                  <div className="row wrap">
                    {SELF.map((s) => (
                      <button key={s.id} className={`btn self-${s.id}`} onClick={() => next(s.id)}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {done && (
          <div className="quiz-end">
            <div className="quiz-sum">
              {SELF.map((s) => (
                <div key={s.id} className={`sum-${s.id}`}>
                  <b>{results.filter((r) => r.self === s.id).length}</b>
                  {s.label.slice(2)}
                </div>
              ))}
            </div>
            <ol className="quiz-list">
              {results.map((r) => (
                <li key={r.card.id}>
                  <span className={`dot d-${r.self}`} aria-hidden="true" />
                  <span className="grow">
                    <span className="small muted">{r.card.conceptTitle}</span>
                    <br />
                    {r.card.q}
                  </span>
                  {r.score !== null && <span className="small strong">{r.score}%</span>}
                </li>
              ))}
            </ol>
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
                Recommencer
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
