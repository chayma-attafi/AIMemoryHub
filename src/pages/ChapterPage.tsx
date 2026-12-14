import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CHAPTERS, chapterById } from '../data/chapters';
import { chapterContent } from '../data/chapterLevels';
import { moduleById } from '../data/modules';
import type { ConceptRef, Level } from '../data/types';
import { ConceptPopup } from '../components/ConceptPopup';
import { ChapterDiagram } from '../components/Diagrams';
import { Essentials } from '../components/Essentials';
import { MemoChain } from '../components/MemoChain';
import { ESSENTIALS } from '../data/essentials';
import { LevelPicker, LevelTag, ResourceRow } from '../components/ui';
import { conceptLevel, fitsLevel, LEVEL_INFO, LEVELS, levelRank } from '../lib/levels';
import { useProgress } from '../lib/progress';
import { allResources } from '../lib/selectors';
import { SkillQuiz } from '../components/SkillQuiz';
import type { QuizScope } from '../lib/quiz';
import { levelName, tr } from '../lib/lang';

const QUIZ_SIZE = 8;

export function ChapterPage() {
  const { id = '' } = useParams();
  const { state, conceptStatus, chapterLevel, hasChapterLevel, setChapterLevel } = useProgress();
  const ch = chapterById(id);
  const mod = moduleById(id);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const close = useCallback(() => setOpenSlug(null), []);
  const [quiz, setQuiz] = useState<{ title: string; scope: QuizScope } | null>(null);
  const closeQuiz = useCallback(() => setQuiz(null), []);

  if (!ch || !mod) {
    return (
      <div className="page">
        <h1>{tr('Chapitre introuvable', 'Chapter not found')}</h1>
        <Link to="/">{tr("Retour à l'exploration", 'Back to explore')}</Link>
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

  // Quiz à choix multiples : tout le chapitre à ton niveau, ou un seul concept.
  const startChapterQuiz = () => setQuiz({ title: mod.name, scope: { module: id, level, size: QUIZ_SIZE } });
  const startConceptQuiz = (slug: string) => {
    setOpenSlug(null);
    setQuiz({ title: mod.concepts.find((c) => c.slug === slug)?.title ?? slug, scope: { concept: slug, level, size: 6 } });
  };

  return (
    <div className="chapter" style={{ ['--c' as string]: ch.color, ['--cl' as string]: ch.light }}>
      <section className="hero">
        <div className="hero-text">
          <Link to="/" className="hero-back">
            ← Explorer
          </Link>
          <div className="hero-num">{tr('Chapitre', 'Chapter')} {mod.num}</div>
          <h1>{mod.name}</h1>
          <p className="hero-one">{ch.oneLiner}</p>
          <div>
            <div className="hero-label">{tr('Mon niveau dans ce chapitre', 'My level in this chapter')}</div>
            <LevelPicker dark label={`${tr('Mon niveau en', 'My level in')} ${mod.name}`} value={level} onChange={(l) => setChapterLevel(id, l)} />
          </div>
          <div className="hero-progress">
            {done} / {mod.concepts.length} {tr('concepts maîtrisés', 'concepts mastered')}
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
        <section className="level-choice" aria-label={tr('Choisir mon niveau', 'Choose my level')}>
          <h2>{tr(`Quel est ton niveau en ${mod.name} ?`, `What is your level in ${mod.name}?`)}</h2>
          <p className="muted">{tr("Le résumé, les concepts et les questions s'adaptent. Tu pourras changer à tout moment.", 'The summary, concepts and questions adapt. You can change it anytime.')}</p>
          <div className="level-cards">
            {LEVELS.map((l, n) => (
              <button key={l} className="level-card" onClick={() => setChapterLevel(id, l)}>
                <span className="bars big" aria-hidden="true">
                  {[0, 1, 2].map((b) => (
                    <i key={b} className={b <= n ? 'full' : ''} style={{ height: 8 + b * 7 }} />
                  ))}
                </span>
                <b>{levelName(l)}</b>
                <span className="level-card-short">{LEVEL_INFO[l].short}</span>
                <span className="muted small">{LEVEL_INFO[l].pitch}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="chapter-body">
        {ESSENTIALS[id] ? (
          <section>
            <h2 className="section-title">{tr("L'essentiel à savoir par cœur", 'The essentials to know by heart')}</h2>
            <Essentials id={id} level={level} onOpen={setOpenSlug} />
          </section>
        ) : (
          <>
            <section className="memo-card">
              <h2 className="section-title">{tr('La chaîne à retenir', 'The chain to remember')}</h2>
              <MemoChain id={id} onOpen={setOpenSlug} />
            </section>

            <section>
              <h2 className="section-title">{tr('4 idées-clés', '4 key ideas')}</h2>
              <ol className="ideas-list">
                {content.keyIdeas.map((k) => (
                  <li key={k.t}>
                    <b>{k.t}</b>
                    <span>{k.d}</span>
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}

        <section>
          <h2 className="section-title">
            {level === 'Advanced' ? tr('Tous les concepts', 'All concepts') : `${tr('Tes concepts', 'Your concepts')} (${mine.length})`}
          </h2>
          <ConceptChips items={mine} status={conceptStatus} onOpen={setOpenSlug} />
          {later.length > 0 && (
            <details className="later">
              <summary>
                {tr('Pour plus tard :', 'For later:')} {later.length} concept{later.length > 1 ? 's' : ''} {tr('de niveau supérieur', 'at a higher level')}
              </summary>
              <ConceptChips items={later} status={conceptStatus} onOpen={setOpenSlug} dim />
            </details>
          )}
        </section>

        <div className="folds">
          <details className="fold">
            <summary>
              📖 {tr("Lire l'explication", 'Read the explanation')} <LevelTag level={level} />
            </summary>
            <p>{content.summary}</p>
            {level !== 'Advanced' && (
              <div className="analogy">
                <span>{tr('Analogie', 'Analogy')}</span>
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
                🎯
              </span>
              <div className="grow">
                <h2>{tr('Tester vos compétences', 'Test your skills')}</h2>
                <p className="muted">
                  {tr(`Quiz de ${QUIZ_SIZE} questions à 4 choix, à ton niveau : définitions, images, techniques et questions d'entretien.`, `A ${QUIZ_SIZE}-question quiz with 4 choices, at your level: definitions, images, techniques and interview questions.`)}
                </p>
              </div>
              <button className="btn btn-chapter" onClick={startChapterQuiz}>
                {tr('Commencer →', 'Start →')}
              </button>
            </div>
            <div className="quiz-cta-concepts">
              <span className="small strong">{tr('Ou un seul concept :', 'Or a single concept:')}</span>
              {mine.map((c) => (
                <button key={c.slug} className="chip" onClick={() => startConceptQuiz(c.slug)}>
                  {c.title}
                </button>
              ))}
            </div>
          </section>

          {resources.length > 0 && (
            <details className="fold">
              <summary>🔗 {tr('Pour aller plus loin', 'Further reading')} ({resources.length})</summary>
              {resources.map((r) => (
                <ResourceRow key={r.id} r={r} />
              ))}
            </details>
          )}
        </div>

        <nav className="chapter-nav" aria-label={tr('Chapitres', 'Chapters')}>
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
      {quiz && <SkillQuiz key={quiz.title} title={quiz.title} scope={quiz.scope} onClose={closeQuiz} />}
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
