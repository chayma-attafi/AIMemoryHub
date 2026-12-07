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
        <h1>Concept introuvable</h1>
        <Link to="/">Retour à l'exploration</Link>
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

  const beginner = level === 'Débutant';
  const advanced = level === 'Avancé';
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
        <div className="row wrap" role="group" aria-label="Ma maîtrise de ce concept">
          {STATUSES.map((s) => (
            <button key={s} className={`btn ${status === s ? 'btn-primary' : ''}`} aria-pressed={status === s} onClick={() => setConceptStatus(slug, s)}>
              {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </header>

      <div className="level-bar">
        <span className="small strong">Affichage pour le niveau</span>
        <LevelPicker label={`Mon niveau en ${mod.name}`} value={level} onChange={(l) => setChapterLevel(mod.id, l)} />
        <span className="muted small">(s'applique à tout le chapitre {mod.name})</span>
      </div>

      {!fitsLevel(cLevel, level) && (
        <div className="notice">
          Ce concept est de niveau <b>{cLevel.toLowerCase()}</b>, au-dessus de ton niveau actuel en {mod.name}.
          {fiche && fiche.prerequisites.length > 0 && <> Commence par ses prérequis (à droite).</>}
        </div>
      )}

      <div className="concept-layout">
        <div className="stack grow-main">
          {fiche ? (
            <>
              <section className="tldr">
                <div className="eyebrow">{beginner && extras ? 'Simplement' : 'TL;DR'}</div>
                <p>{beginner && extras ? extras.debutant.explain : fiche.tldr}</p>
              </section>

              {beginner && (
                <section className="card">
                  <h2>Pour se représenter</h2>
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
                  Voir la version technique (formule, code) ↓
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
                      <h2>L'essentiel technique</h2>
                      {fiche.formula && <div className="formula">{fiche.formula}</div>}
                      <p className="body">{fiche.technical}</p>
                    </div>
                  </section>

                  {fiche.code && (
                    <section className="card">
                      <h2>Code minimal · {fiche.code.label}</h2>
                      <pre className="code">{fiche.code.source}</pre>
                    </section>
                  )}
                </>
              )}

              <section className="card">
                <h2>Pièges fréquents</h2>
                <ul className="body">
                  {(beginner ? fiche.pitfalls.slice(0, 2) : fiche.pitfalls).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>

              {advanced && extras && (
                <section className="deep">
                  <div className="eyebrow">Niveau avancé</div>
                  <h2>Pour aller au fond</h2>
                  <ul>
                    {extras.avance.deeper.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="card">
                <div className="card-head">
                  <h2>Questions d'entretien · niveau {level.toLowerCase()}</h2>
                  <Link to={`/entretien?concept=${slug}`} className="btn">
                    M'entraîner sur ce concept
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
                <div className="eyebrow">En une phrase</div>
                <p>{ref!.def}</p>
              </section>
              <section className="card">
                <p className="muted small">
                  La fiche détaillée (intuition, code, pièges, questions d'entretien) arrive bientôt. En attendant : le{' '}
                  <Link to={`/chapitre/${mod.id}`}>résumé du chapitre</Link> et les ressources à droite.
                </p>
              </section>
            </>
          )}
        </div>

        <aside className="stack aside">
          <section className="card">
            <h2>Ressources</h2>
            {resources.length === 0 && <p className="muted small">Aucune ressource pour l'instant.</p>}
            {resources.map((r) => (
              <ResourceRow key={r.id} r={r} />
            ))}
          </section>

          {fiche && (
            <section className="card">
              <h2>Liens dans la carte</h2>
              <ConceptChips label="Prérequis" slugs={fiche.prerequisites} />
              <ConceptChips label="Ensuite" slugs={fiche.next} accent />
            </section>
          )}

          <section className="card">
            <label htmlFor="notes" className="h2-label">
              Mes notes
            </label>
            <textarea
              id="notes"
              className="textarea"
              rows={6}
              placeholder="Ce que je retiens avec mes mots…"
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

