import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapterById } from '../data/chapters';
import { CONCEPT_EXTRAS } from '../data/conceptLevels';
import { conceptBySlug } from '../data/concepts';
import { conceptRef, moduleById } from '../data/modules';
import { conceptLevel, fitsLevel, levelRank } from '../lib/levels';
import { STATUS_LABEL, useProgress, type ConceptStatus } from '../lib/progress';
import { ALL_CARDS, resourceById } from '../lib/selectors';
import { KindsMap } from './KindsMap';
import { LevelTag, ResourceRow } from './ui';
import { tr } from '../lib/lang';

const STATUSES: ConceptStatus[] = ['en-cours', 'a-revoir', 'maitrise'];

type Tab = 'essentiel' | 'comprendre' | 'types' | 'pieges' | 'entretien' | 'ressources';

/**
 * Tout un concept dans une carte, rangé en onglets : on n'a pas besoin
 * d'ouvrir la fiche complète. Les concepts « avant » et « après » ouvrent
 * leur propre popup.
 */
export function ConceptPopup({
  slug,
  onClose,
  onOpen,
  onQuiz,
}: {
  slug: string;
  onClose: () => void;
  onOpen: (slug: string) => void;
  onQuiz?: (slug: string) => void;
}) {
  const { state, conceptStatus, setConceptStatus, chapterLevel } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>('essentiel');
  const [openQ, setOpenQ] = useState<number | null>(0);

  const c = conceptRef(slug);
  const fiche = conceptBySlug(slug);
  const mod = c ? moduleById(c.module) : undefined;
  const ch = c ? chapterById(c.module) : undefined;

  useEffect(() => {
    setTab('essentiel');
    setOpenQ(0);
    ref.current?.focus();
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!c || !mod || !ch) return null;

  const level = chapterLevel(mod.id);
  const beginner = level === 'Beginner';
  const extras = CONCEPT_EXTRAS[slug];
  const status = conceptStatus(slug);
  const questions = ALL_CARDS.filter((q) => q.concept === slug && fitsLevel(q.level, level));
  const before = (fiche?.prerequisites ?? []).map(conceptRef).filter((r) => !!r);
  const after = (fiche?.next ?? []).map(conceptRef).filter((r) => !!r);
  const resources = (fiche?.resources ?? [])
    .map((id) => resourceById(id, state.customResources))
    .filter((r) => !!r)
    .sort((a, b) => Math.abs(levelRank(a.level) - levelRank(level)) - Math.abs(levelRank(b.level) - levelRank(level)));

  const tabs: { id: Tab; label: string; show: boolean }[] = [
    { id: 'essentiel', label: tr("L'essentiel", 'Essentials'), show: true },
    { id: 'comprendre', label: tr('Comprendre', 'Understand'), show: !!fiche },
    { id: 'types', label: fiche?.kinds ? `Types (${fiche.kinds.items.length})` : 'Types', show: !!fiche?.kinds },
    { id: 'pieges', label: tr('Pièges', 'Pitfalls'), show: !!fiche?.pitfalls.length },
    { id: 'entretien', label: `${tr('Entretien', 'Interview')} (${questions.length})`, show: questions.length > 0 },
    { id: 'ressources', label: tr('Ressources', 'Resources'), show: resources.length > 0 },
  ];

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="popup cpop cpop2"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cpop-title"
        tabIndex={-1}
        ref={ref}
        style={{ ['--c' as string]: ch.color, ['--cl' as string]: ch.light }}
      >
        <button className="popup-close" onClick={onClose} aria-label={tr('Fermer', 'Close')}>
          ×
        </button>

        <div className="popup-eyebrow">
          {mod.num} · {mod.name}
        </div>
        <div className="cpop-title">
          <h2 id="cpop-title">{c.title}</h2>
          <LevelTag level={conceptLevel(slug)} />
        </div>
        <p className="cp2-def">{c.def}</p>

        {/* Sa place dans le parcours, sur une ligne. */}
        <div className="cp2-path" aria-label={tr('Sa place dans le parcours', 'Its place in the path')}>
          <span className="cp2-path-label">{tr('Avant', 'Before')}</span>
          {before.length ? (
            before.map((r) => (
              <button key={r.slug} className="chip" onClick={() => onOpen(r.slug)}>
                {r.title}
              </button>
            ))
          ) : (
            <span className="muted small">{tr('point de départ', 'starting point')}</span>
          )}
          <span className="cp2-path-sep" aria-hidden="true">
            →
          </span>
          <span className="cp2-path-label">{tr('Après', 'After')}</span>
          {after.length ? (
            after.map((r) => (
              <button key={r.slug} className="chip" onClick={() => onOpen(r.slug)}>
                {r.title}
              </button>
            ))
          ) : (
            <span className="muted small">{tr('fin du parcours', 'end of the path')}</span>
          )}
        </div>

        <div className="cp2-tabs" role="tablist">
          {tabs
            .filter((t) => t.show)
            .map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
        </div>

        <div className="cp2-panel" role="tabpanel">
          {tab === 'essentiel' && (
            <div className="cp2-ess">
              <div className="cp2-block">
                <span className="cp2-label">{beginner && extras ? tr('Simplement', 'Simply put') : tr('En bref', 'In short')}</span>
                <p>{beginner && extras ? extras.debutant.explain : (fiche?.tldr ?? c.def)}</p>
              </div>
              {fiche && (
                <div className="cp2-block cp2-image">
                  <span className="cp2-label">{tr("Pour s'en souvenir", 'To remember it')}</span>
                  <p>{fiche.intuition}</p>
                </div>
              )}
              {fiche?.pitfalls[0] && (
                <div className="cp2-block cp2-trap">
                  <span className="cp2-label">{tr('Le piège n° 1', 'Pitfall #1')}</span>
                  <p>{fiche.pitfalls[0]}</p>
                </div>
              )}
            </div>
          )}

          {tab === 'comprendre' && fiche && (
            <div className="cp2-stack">
              {fiche.formula && <div className="formula">{fiche.formula}</div>}
              <p className="body">{fiche.technical}</p>
              {fiche.code && (
                <>
                  <span className="cp2-label">{tr('Code minimal', 'Minimal code')} · {fiche.code.label}</span>
                  <pre className="code">{fiche.code.source}</pre>
                </>
              )}
            </div>
          )}

          {tab === 'types' && fiche?.kinds && (
            <KindsMap key={slug} root={fiche.title} kinds={fiche.kinds} level={level} slug={slug} />
          )}

          {tab === 'pieges' && fiche && (
            <div className="cp2-stack">
              <ol className="cp2-list">
                {fiche.pitfalls.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
              {level === 'Advanced' && extras && (
                <>
                  <span className="cp2-label">{tr('Pour aller au fond', 'Going deeper')}</span>
                  <ul className="cp2-list">
                    {extras.avance.deeper.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {tab === 'entretien' && (
            <div className="cp2-stack">
              {questions.map((q, i) => (
                <div key={q.id} className="qa">
                  <button className="qa-q" aria-expanded={openQ === i} onClick={() => setOpenQ(openQ === i ? null : i)}>
                    <span className="grow">{q.q}</span>
                    <LevelTag level={q.level} />
                    <span aria-hidden="true" className="qa-sign">
                      {openQ === i ? '−' : '+'}
                    </span>
                  </button>
                  {openQ === i && <p className="body qa-a">{q.a}</p>}
                </div>
              ))}
              {onQuiz && (
                <button className="btn btn-chapter cp2-quiz" onClick={() => onQuiz(slug)}>
                  {tr('Me tester sur ce concept (quiz)', 'Test me on this concept (quiz)')}
                </button>
              )}
            </div>
          )}

          {tab === 'ressources' && (
            <div className="cp2-stack">
              {resources.map((r) => (
                <ResourceRow key={r.id} r={r} />
              ))}
            </div>
          )}
        </div>

        <div className="popup-foot">
          <div className="row wrap" role="group" aria-label={tr("Où j'en suis", 'Where I am')}>
            {STATUSES.map((s) => (
              <button key={s} className={`btn${status === s ? ' btn-chapter' : ''}`} aria-pressed={status === s} onClick={() => setConceptStatus(slug, s)}>
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
          <Link to={`/concept/${slug}`} className="small cp2-full">
            {tr('Ouvrir en pleine page', 'Open full page')}
          </Link>
        </div>
      </div>
    </div>
  );
}
