import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CONCEPT_EXTRAS } from '../data/conceptLevels';
import { conceptBySlug } from '../data/concepts';
import { conceptRef, moduleById } from '../data/modules';
import { LevelPicker, LevelTag, ResourceRow, StatusPill } from '../components/ui';
import { conceptLevel, fitsLevel, levelRank } from '../lib/levels';
import { STATUS_LABEL, useProgress, type ConceptStatus } from '../lib/progress';
import { ALL_CARDS, allResources, resourceById } from '../lib/selectors';
import { KindsMap } from '../components/KindsMap';
import { levelName, tr } from '../lib/lang';

const STATUSES: ConceptStatus[] = ['en-cours', 'a-revoir', 'maitrise'];

export function ConceptPage() {
  const { slug = '' } = useParams();
  const { state, conceptStatus, setConceptStatus, setConceptNotes, chapterLevel, setChapterLevel } = useProgress();
  const [open, setOpen] = useState<number | null>(0);
  const [showTech, setShowTech] = useState(false);

  const ref = conceptRef(slug);
  const fiche = conceptBySlug(slug);
  if (!ref && !fiche) {
    return (
      <div className="page">
        <h1>{tr('Concept introuvable', 'Concept not found')}</h1>
        <Link to="/">{tr("Retour à l'exploration", 'Back to explore')}</Link>
      </div>
    );
  }

  const title = fiche?.title ?? ref!.title;
  const mod = moduleById(fiche?.module ?? ref!.module)!;
  const level = chapterLevel(mod.id);
  const cLevel = conceptLevel(slug);
  const extras = CONCEPT_EXTRAS[slug];
  const status = conceptStatus(slug);
  const questions = ALL_CARDS.filter((c) => c.concept === slug && fitsLevel(c.level, level));
  const resources = (
    fiche
      ? fiche.resources.map((id) => resourceById(id, state.customResources)).filter((r) => !!r)
      : allResources(state.customResources).filter((r) => r.modules.includes(mod.id))
  ).sort((a, b) => Math.abs(levelRank(a.level) - levelRank(level)) - Math.abs(levelRank(b.level) - levelRank(level)));

  const beginner = level === 'Beginner';
  const advanced = level === 'Advanced';
  const showTechnical = !beginner || showTech;

  return (
    <div className="page">
      <div className="muted small">
        <Link to="/">Explorer</Link> › <Link to={`/chapitre/${mod.id}`}>{`${mod.num} · ${mod.name}`}</Link> › {title}
      </div>

      <header className="page-header">
        <div>
          <div className="row">
            <StatusPill status={status} />
            <LevelTag level={cLevel} />
          </div>
          <h1>{title}</h1>
        </div>
        <div className="row wrap" role="group" aria-label={tr('Ma maîtrise de ce concept', 'My mastery of this concept')}>
          {STATUSES.map((s) => (
            <button key={s} className={`btn ${status === s ? 'btn-primary' : ''}`} aria-pressed={status === s} onClick={() => setConceptStatus(slug, s)}>
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </header>

      <div className="level-bar">
        <span className="small strong">{tr('Affichage pour le niveau', 'Showing for level')}</span>
        <LevelPicker label={`${tr('Mon niveau en', 'My level in')} ${mod.name}`} value={level} onChange={(l) => setChapterLevel(mod.id, l)} />
        <span className="muted small">({tr("s'applique à tout le chapitre", 'applies to the whole chapter')} {mod.name})</span>
      </div>

      {!fitsLevel(cLevel, level) && (
        <div className="notice">
          {tr('Ce concept est de niveau', 'This concept is')} <b>{levelName(cLevel).toLowerCase()}</b>{tr(', au-dessus de ton niveau actuel en', ' level, above your current level in')} {mod.name}.
          {fiche && fiche.prerequisites.length > 0 && <> {tr('Commence par ses prérequis (à droite).', 'Start with its prerequisites (on the right).')}</>}
        </div>
      )}

      <div className="concept-layout">
        <div className="stack grow-main">
          {fiche ? (
            <>
              <section className="tldr">
                <div className="eyebrow">{beginner && extras ? tr('Simplement', 'Simply put') : 'TL;DR'}</div>
                <p>{beginner && extras ? extras.debutant.explain : fiche.tldr}</p>
              </section>

              {beginner && (
                <section className="card">
                  <h2>{tr('Pour se représenter', 'Picture it')}</h2>
                  <p className="body">{fiche.intuition}</p>
                </section>
              )}

              {fiche.kinds && (
                <section className="card">
                  <h2>{fiche.kinds.title}</h2>
                  <KindsMap key={fiche.slug} root={fiche.title} kinds={fiche.kinds} level={level} slug={fiche.slug} />
                </section>
              )}

              {beginner && !showTech && (
                <button className="btn reveal" onClick={() => setShowTech(true)}>
                  {tr('Voir la version technique (formule, code) ↓', 'See the technical version (formula, code) ↓')}
                </button>
              )}

              {showTechnical && (
                <>
                  <section className={`card ${beginner ? '' : 'two-col-inner'}`}>
                    {!beginner && (
                      <div>
                        <h2>Intuition</h2>
                        <p className="body">{fiche.intuition}</p>
                      </div>
                    )}
                    <div>
                      <h2>{tr("L'essentiel technique", 'Technical essentials')}</h2>
                      {fiche.formula && <div className="formula">{fiche.formula}</div>}
                      <p className="body">{fiche.technical}</p>
                    </div>
                  </section>

                  {fiche.code && (
                    <section className="card">
                      <h2>{tr('Code minimal', 'Minimal code')} · {fiche.code.label}</h2>
                      <pre className="code">{fiche.code.source}</pre>
                    </section>
                  )}
                </>
              )}

              <section className="card">
                <h2>{tr('Pièges fréquents', 'Common pitfalls')}</h2>
                <ul className="body">
                  {(beginner ? fiche.pitfalls.slice(0, 2) : fiche.pitfalls).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>

              {advanced && extras && (
                <section className="deep">
                  <div className="eyebrow">{tr('Niveau avancé', 'Advanced level')}</div>
                  <h2>{tr('Pour aller au fond', 'Going deeper')}</h2>
                  <ul>
                    {extras.avance.deeper.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="card">
                <div className="card-head">
                  <h2>{tr("Questions d'entretien · niveau", 'Interview questions ·')} {levelName(level).toLowerCase()}</h2>
                  <Link to={`/entretien?concept=${slug}`} className="btn">
                    {tr("M'entraîner sur ce concept", 'Practice this concept')}
                  </Link>
                </div>
                {questions.map((q, i) => (
                  <div key={q.id} className="qa">
                    <button className="qa-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                      <span className="grow">{q.q}</span>
                      <LevelTag level={q.level} />
                      <span aria-hidden="true" className="qa-sign">{open === i ? '−' : '+'}</span>
                    </button>
                    {open === i && <p className="body qa-a">{q.a}</p>}
                  </div>
                ))}
              </section>
            </>
          ) : (
            <>
              <section className="tldr">
                <div className="eyebrow">{tr('En une phrase', 'In one sentence')}</div>
                <p>{ref!.def}</p>
              </section>
              <section className="card">
                <p className="muted small">
                  {tr("La fiche détaillée (intuition, code, pièges, questions d'entretien) arrive bientôt. En attendant : le", 'The detailed sheet (intuition, code, pitfalls, interview questions) is coming soon. Meanwhile: the')}{' '}
                  <Link to={`/chapitre/${mod.id}`}>{tr('résumé du chapitre', 'chapter summary')}</Link> {tr('et les ressources à droite.', 'and the resources on the right.')}
                </p>
              </section>
            </>
          )}
        </div>

        <aside className="stack aside">
          <section className="card">
            <h2>{tr('Ressources', 'Resources')}</h2>
            {resources.length === 0 && <p className="muted small">{tr("Aucune ressource pour l'instant.", 'No resources yet.')}</p>}
            {resources.map((r) => (
              <ResourceRow key={r.id} r={r} />
            ))}
          </section>

          {fiche && (
            <section className="card">
              <h2>{tr('Liens dans la carte', 'Links on the map')}</h2>
              <ConceptChips label={tr('Prérequis', 'Prerequisites')} slugs={fiche.prerequisites} />
              <ConceptChips label={tr('Ensuite', 'Next')} slugs={fiche.next} accent />
            </section>
          )}

          <section className="card">
            <label htmlFor="notes" className="h2-label">
              {tr('Mes notes', 'My notes')}
            </label>
            <textarea
              id="notes"
              className="textarea"
              rows={6}
              placeholder={tr('Ce que je retiens avec mes mots…', 'What I remember, in my own words…')}
              value={state.concepts[slug]?.notes ?? ''}
              onChange={(e) => setConceptNotes(slug, e.target.value)}
            />
          </section>
        </aside>
      </div>
    </div>
  );
}

function ConceptChips({ label, slugs, accent }: { label: string; slugs: string[]; accent?: boolean }) {
  if (slugs.length === 0) return null;
  return (
    <div className="chip-group">
      <div className="muted small">{label}</div>
      <div className="chips">
        {slugs.map((s) => (
          <Link key={s} to={`/concept/${s}`} className={`chip ${accent ? 'chip-accent' : ''}`}>
            {conceptRef(s)?.title ?? s}
          </Link>
        ))}
      </div>
    </div>
  );
}

