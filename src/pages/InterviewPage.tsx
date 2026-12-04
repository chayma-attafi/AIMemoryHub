import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MODULES } from '../data/modules';
import { useProgress } from '../lib/progress';
import { LevelTag } from '../components/ui';
import { fitsLevel } from '../lib/levels';
import { ALL_CARDS, moduleLabel, type Card } from '../lib/selectors';
import { isDue, nextInterval, RATINGS, todayStr } from '../lib/srs';

const ANSWER_SECONDS = 120;

export function InterviewPage() {
  const { state, rateCard, chapterLevel } = useProgress();
  const fits = (c: Card) => fitsLevel(c.level, chapterLevel(c.module));
  const [params, setParams] = useSearchParams();
  const conceptFilter = params.get('concept');
  const [moduleFilter, setModuleFilter] = useState('');
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [seconds, setSeconds] = useState(ANSWER_SECONDS);

  // La file est figée quand le filtre change : noter une carte ne la réordonne pas en cours de session.
  const queue: Card[] = useMemo(() => {
    const today = todayStr();
    const rank = (c: Card) => {
      const s = state.cards[c.id];
      if (!s) return 1; // nouvelle
      return s.due <= today ? 0 : 2; // due, puis déjà planifiée
    };
    return ALL_CARDS.filter((c) => fits(c) && (!conceptFilter || c.concept === conceptFilter) && (!moduleFilter || c.module === moduleFilter)).sort(
      (a, b) => rank(a) - rank(b) || (state.cards[a.id]?.due ?? '').localeCompare(state.cards[b.id]?.due ?? ''),
    );
  }, [conceptFilter, moduleFilter, state.levels]);

  const card = queue[index];
  const dueCount = ALL_CARDS.filter((c) => fits(c) && isDue(state.cards[c.id])).length;
  const newCount = ALL_CARDS.filter((c) => fits(c) && !state.cards[c.id]).length;

  useEffect(() => {
    setSeconds(ANSWER_SECONDS);
    if (revealed) return;
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [index, revealed, card?.id]);

  function pickModule(id: string) {
    setModuleFilter(id);
    if (conceptFilter) setParams({});
    reset(0);
  }

  function reset(i: number) {
    setIndex(i);
    setAnswer('');
    setRevealed(false);
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="page narrow">
      <header className="page-header">
        <div>
          <h1>Révisions & mode entretien</h1>
          <p className="muted">
            Réponds comme face à un recruteur, compare avec la réponse attendue, puis note-toi : la carte reviendra au bon moment.
            · {dueCount} à réviser · {newCount} nouvelles · questions filtrées selon ton niveau dans chaque chapitre
          </p>
        </div>
        {card && (
          <div className="muted">
            Question <b>{index + 1}</b> / {queue.length}
          </div>
        )}
      </header>

      <div className="chips" role="group" aria-label="Filtrer par module">
        <button className={`chip-btn ${!moduleFilter && !conceptFilter ? 'on' : ''}`} aria-pressed={!moduleFilter && !conceptFilter} onClick={() => pickModule('')}>
          Tous
        </button>
        {MODULES.filter((m) => ALL_CARDS.some((c) => c.module === m.id)).map((m) => (
          <button key={m.id} className={`chip-btn ${moduleFilter === m.id ? 'on' : ''}`} aria-pressed={moduleFilter === m.id} onClick={() => pickModule(m.id)}>
            {m.name}
          </button>
        ))}
      </div>
      {conceptFilter && (
        <p className="muted small">
          Filtré sur un concept · <button className="link-btn" onClick={() => pickModule('')}>voir toutes les questions</button>
        </p>
      )}

      {!card ? (
        <section className="card empty">
          <h2>Session terminée</h2>
          <p className="body">Tu as passé toutes les questions de cette sélection. Reviens demain pour les cartes planifiées.</p>
          <button className="btn btn-primary" onClick={() => reset(0)}>
            Recommencer
          </button>
        </section>
      ) : (
        <>
          <section className="card stack">
            <div className="row between wrap">
              <span className="eyebrow accent">
                {moduleLabel(card.module)} · <Link to={`/concept/${card.concept}`}>{card.conceptTitle}</Link>
                {isDue(state.cards[card.id]) ? ' · à réviser' : !state.cards[card.id] ? ' · nouvelle' : ''}
              </span>
              <span className={`timer ${seconds === 0 ? 'timer-out' : ''}`} aria-label="Temps restant">
                {mm}:{ss}
              </span>
            </div>
            <div><LevelTag level={card.level} /></div>
            <h2 className="question">{card.q}</h2>
            <label htmlFor="ans" className="small strong">
              Ta réponse
            </label>
            <textarea id="ans" className="textarea" rows={5} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Réponds à voix haute ou par écrit, en 1 à 2 minutes…" />
            {!revealed && (
              <div className="row wrap">
                <button className="btn btn-primary" onClick={() => setRevealed(true)}>
                  Voir la réponse attendue
                </button>
                <button className="btn" onClick={() => reset(index + 1)}>
                  Passer
                </button>
              </div>
            )}
          </section>

          {revealed && (
            <section className="card stack">
              <h2>Réponse attendue</h2>
              <p className="body">{card.a}</p>
              <div>
                <div className="small strong">Comment tu l'as vécue ? (planifie la prochaine révision)</div>
                <div className="row wrap rating">
                  {RATINGS.map(({ rating, label }) => {
                    const days = nextInterval(state.cards[card.id], rating);
                    return (
                      <button
                        key={rating}
                        className="btn"
                        onClick={() => {
                          rateCard(card.id, rating);
                          reset(index + 1);
                        }}
                      >
                        {label} · {days === 1 ? 'demain' : `${days} j`}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="muted small">
                Bientôt : évaluation automatique de ta réponse par Claude (note, points couverts, points manquants).
              </p>
            </section>
          )}
        </>
      )}
    </div>
  );
}
