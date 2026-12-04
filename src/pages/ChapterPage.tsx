import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CHAPTERS, chapterById } from '../data/chapters';
import { chapterContent } from '../data/chapterLevels';
import { moduleById } from '../data/modules';
import type { ConceptRef, Level } from '../data/types';
import { ConceptPopup } from '../components/ConceptPopup';
import { ChapterDiagram } from '../components/Diagrams';
import { MemoChain } from '../components/MemoChain';
import { LevelPicker, LevelTag, ResourceRow } from '../components/ui';
import { conceptLevel, fitsLevel, LEVEL_INFO, LEVELS, levelRank } from '../lib/levels';
import { useProgress } from '../lib/progress';
import { ALL_CARDS, allResources, type Card } from '../lib/selectors';
import { InterviewQuiz } from '../components/InterviewQuiz';

const QUIZ_SIZE = 6;
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

export function ChapterPage() {
  const { id = '' } = useParams();
  const { state, conceptStatus, chapterLevel, hasChapterLevel, setChapterLevel } = useProgress();
  const ch = chapterById(id);
  const mod = moduleById(id);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const close = useCallback(() => setOpenSlug(null), []);
  const [quiz, setQuiz] = useState<{ title: string; cards: Card[]; tips?: string[] } | null>(null);
  const closeQuiz = useCallback(() => setQuiz(null), []);

  if (!ch || !mod) {
    return (
      <div className="page">
        <h1>Chapitre introuvable</h1>
        <Link to="/">Retour à l'exploration</Link>
      </div>
    );
  }

  const level = chapterLevel(id);
  const content = chapterContent(id, level);
  const i = CHAPTERS.findIndex((c) => c.id === id);
  const prev = CHAPTERS[i - 1];
  const next = CHAPTERS[i + 1];
  const done = mod.concepts.filter((c) => conceptStatus(c.slug) === 'maitrise').length;
  const mine = mod.concepts.filter((c) => fitsLevel(conceptLevel(c.slug), level));
  const later = mod.concepts.filter((c) => !fitsLevel(conceptLevel(c.slug), level));
  // Les ressources les plus proches de ton niveau d'abord.
  const resources = allResources(state.customResources)
    .filter((r) => r.modules.includes(id))
    .sort((a, b) => Math.abs(levelRank(a.level) - levelRank(level)) - Math.abs(levelRank(b.level) - levelRank(level)))
    .slice(0, 5);

  // Questions d'entretien du chapitre, à ton niveau.
  const chapterCards = ALL_CARDS.filter((c) => c.module === id && fitsLevel(c.level, level));
  const startChapterQuiz = () =>
    setQuiz({ title: mod.name, cards: shuffle(chapterCards).slice(0, QUIZ_SIZE), tips: content.interview });
  const startConceptQuiz = (slug: string) => {
    const all = ALL_CARDS.filter((c) => c.concept === slug);
    const mineOnly = all.filter((c) => fitsLevel(c.level, level));
    setOpenSlug(null);
    setQuiz({ title: all[0]?.conceptTitle ?? slug, cards: mineOnly.length ? mineOnly : all });
  };

  return (
    <div className="chapter" style={{ ['--c' as string]: ch.color, ['--cl' as string]: ch.light }}>
      <section className="hero">
        <div className="hero-text">
          <Link to="/" className="hero-back">
            ← Explorer
          </Link>
          <div className="hero-num">Chapitre {mod.num}</div>
          <h1>{mod.name}</h1>
          <p className="hero-one">{ch.oneLiner}</p>
          <div>
            <div className="hero-label">Mon niveau dans ce chapitre</div>
            <LevelPicker dark label={`Mon niveau en ${mod.name}`} value={level} onChange={(l) => setChapterLevel(id, l)} />
          </div>
          <div className="hero-progress">
            {done} / {mod.concepts.length} concepts maîtrisés
            <div className="hero-bar">
              <div style={{ width: `${(done / mod.concepts.length) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className="hero-diagram">
          <ChapterDiagram id={ch.id} color={ch.light} />
        </div>
      </section>

      {!hasChapterLevel(id) && (
        <section className="level-choice" aria-label="Choisir mon niveau">
          <h2>Quel est ton niveau en {mod.name} ?</h2>
          <p className="muted">Le résumé, les concepts et les questions s'adaptent. Tu pourras changer à tout moment.</p>
          <div className="level-cards">
            {LEVELS.map((l, n) => (
              <button key={l} className="level-card" onClick={() => setChapterLevel(id, l)}>
                <span className="bars big" aria-hidden="true">
                  {[0, 1, 2].map((b) => (
                    <i key={b} className={b <= n ? 'full' : ''} style={{ height: 8 + b * 7 }} />
                  ))}
                </span>
                <b>{l}</b>
                <span className="level-card-short">{LEVEL_INFO[l].short}</span>
                <span className="muted small">{LEVEL_INFO[l].pitch}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="chapter-body">
        <section className="memo-card">
          <h2 className="section-title">La chaîne à retenir</h2>
          <MemoChain id={id} onOpen={setOpenSlug} />
        </section>

        <section>
          <h2 className="section-title">4 idées-clés</h2>
          <div className="idea-pills">
            {content.keyIdeas.map((k, n) => (
              <span key={k.t} className="idea-pill" title={k.d}>
                <b>{n + 1}</b>
                {k.t}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">
            {level === 'Avancé' ? 'Tous les concepts' : `Tes concepts (${mine.length})`}
          </h2>
          <ConceptChips items={mine} status={conceptStatus} onOpen={setOpenSlug} />
          {later.length > 0 && (
            <details className="later">
              <summary>
                Pour plus tard : {later.length} concept{later.length > 1 ? 's' : ''} de niveau supérieur
              </summary>
              <ConceptChips items={later} status={conceptStatus} onOpen={setOpenSlug} dim />
            </details>
          )}
        </section>

        <div className="folds">
          <details className="fold">
            <summary>
              📖 Lire l'explication <LevelTag level={level} />
            </summary>
            <p>{content.summary}</p>
            {level !== 'Avancé' && (
              <div className="analogy">
                <span>Analogie</span>
                {ch.analogy}
              </div>
            )}
            <ul className="fold-ideas">
              {content.keyIdeas.map((k) => (
                <li key={k.t}>
                  <b>{k.t}</b> : {k.d}
                </li>
              ))}
            </ul>
          </details>

          <section className="quiz-cta">
            <div className="quiz-cta-main">
              <span className="quiz-cta-icon" aria-hidden="true">
                🎤
              </span>
              <div className="grow">
                <h2>Simulation d'entretien</h2>
                <p className="muted">
                  {Math.min(QUIZ_SIZE, chapterCards.length)} questions tirées au hasard, à ton niveau. Tu écris ta réponse, elle est
                  évaluée et comparée à la réponse modèle.
                </p>
              </div>
              <button className="btn btn-chapter" onClick={startChapterQuiz} disabled={!chapterCards.length}>
                Commencer →
              </button>
            </div>
            <div className="quiz-cta-concepts">
              <span className="small strong">Ou un seul concept :</span>
              {mine.map((c) => (
                <button key={c.slug} className="chip" onClick={() => startConceptQuiz(c.slug)}>
                  {c.title}
                </button>
              ))}
            </div>
          </section>

          {resources.length > 0 && (
            <details className="fold">
              <summary>🔗 Pour aller plus loin ({resources.length})</summary>
              {resources.map((r) => (
                <ResourceRow key={r.id} r={r} />
              ))}
            </details>
          )}
        </div>

        <nav className="chapter-nav" aria-label="Chapitres">
          {prev ? (
            <Link to={`/chapitre/${prev.id}`} className="btn">
              ← {moduleById(prev.id)?.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/chapitre/${next.id}`} className="btn btn-primary">
              {moduleById(next.id)?.name} →
            </Link>
          )}
        </nav>
      </div>
      {openSlug && <ConceptPopup slug={openSlug} onClose={close} onOpen={setOpenSlug} onQuiz={startConceptQuiz} />}
      {quiz && <InterviewQuiz key={quiz.title} title={quiz.title} cards={quiz.cards} tips={quiz.tips} onClose={closeQuiz} />}
    </div>
  );
}

/** Les concepts en pastilles : le titre seul, la définition au survol. */
function ConceptChips({ items, status, onOpen, dim }: { items: ConceptRef[]; status: (s: string) => string; onOpen: (slug: string) => void; dim?: boolean }) {
  return (
    <div className={`chips${dim ? ' dim' : ''}`}>
      {items.map((c) => {
        const lvl: Level = conceptLevel(c.slug);
        return (
          <button key={c.slug} className={`chip chip-${levelRank(lvl)}`} title={c.def} onClick={() => onOpen(c.slug)}>
            <span className={`concept-dot cd-${status(c.slug)}`} aria-hidden="true" />
            {c.title}
          </button>
        );
      })}
    </div>
  );
}
