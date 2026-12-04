import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { chapterById } from '../data/chapters';
import { conceptBySlug } from '../data/concepts';
import { conceptRef, moduleById } from '../data/modules';
import { conceptLevel, fitsLevel } from '../lib/levels';
import { STATUS_LABEL, useProgress, type ConceptStatus } from '../lib/progress';
import { ALL_CARDS } from '../lib/selectors';
import { LevelTag } from './ui';

const STATUSES: ConceptStatus[] = ['en-cours', 'a-revoir', 'maitrise'];

/**
 * Un concept en un coup d'œil : peu de texte, fait pour être retenu.
 * Les concepts « avant » et « après » ouvrent leur propre popup.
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
  const { conceptStatus, setConceptStatus, chapterLevel } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const [card, setCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [kind, setKind] = useState<string | null>(null);

  const c = conceptRef(slug);
  const fiche = conceptBySlug(slug);
  const mod = c ? moduleById(c.module) : undefined;
  const ch = c ? chapterById(c.module) : undefined;

  useEffect(() => {
    setCard(0);
    setFlipped(false);
    setKind(null);
    ref.current?.focus();
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!c || !mod || !ch) return null;

  const level = chapterLevel(mod.id);
  const status = conceptStatus(slug);
  const cards = ALL_CARDS.filter((q) => q.concept === slug && fitsLevel(q.level, level));
  const q = cards[card % Math.max(cards.length, 1)];
  const before = (fiche?.prerequisites ?? []).map(conceptRef).filter((r) => !!r);
  const after = (fiche?.next ?? []).map(conceptRef).filter((r) => !!r);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="popup cpop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cpop-title"
        tabIndex={-1}
        ref={ref}
        style={{ ['--c' as string]: ch.color, ['--cl' as string]: ch.light }}
      >
        <button className="popup-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>

        <div className="popup-eyebrow">
          {mod.num} · {mod.name}
        </div>
        <div className="cpop-title">
          <h2 id="cpop-title">{c.title}</h2>
          <LevelTag level={conceptLevel(slug)} />
        </div>
        <p className="cpop-def">{c.def}</p>

        {/* Sa place dans la chaîne : ce qu'il faut avant, ce qui vient après. */}
        <div className="cpop-path" aria-label="Sa place dans le parcours">
          <div className="cpop-side">
            <span className="cpop-label">Avant</span>
            {before.length ? (
              before.map((r) => (
                <button key={r.slug} className="chip" onClick={() => onOpen(r.slug)}>
                  {r.title}
                </button>
              ))
            ) : (
              <span className="muted small">point de départ</span>
            )}
          </div>
          <span className="cpop-arrow" aria-hidden="true" />
          <div className="cpop-me">{c.title}</div>
          <span className="cpop-arrow" aria-hidden="true" />
          <div className="cpop-side">
            <span className="cpop-label">Après</span>
            {after.length ? (
              after.map((r) => (
                <button key={r.slug} className="chip" onClick={() => onOpen(r.slug)}>
                  {r.title}
                </button>
              ))
            ) : (
              <span className="muted small">fin du parcours</span>
            )}
          </div>
        </div>

        {fiche && (
          <div className="cpop-grid">
            <div className="cpop-box">
              <span className="cpop-label">💡 Pour s'en souvenir</span>
              <p>{fiche.intuition}</p>
            </div>
            {fiche.formula && (
              <div className="cpop-box cpop-formula">
                <span className="cpop-label">🧮 La formule</span>
                <code>{fiche.formula}</code>
              </div>
            )}
            {fiche.pitfalls[0] && (
              <div className="cpop-box cpop-trap">
                <span className="cpop-label">⚠️ Le piège</span>
                <p>{fiche.pitfalls[0]}</p>
              </div>
            )}
          </div>
        )}

        {fiche?.kinds && (
          <div className="cpop-kinds">
            <span className="cpop-label">🧰 {fiche.kinds.title}</span>
            <div className="chips">
              {fiche.kinds.items
                .filter((k) => fitsLevel(k.level ?? 'Débutant', level))
                .map((k) => (
                  <button key={k.name} className={`chip${kind === k.name ? ' chip-on' : ''}`} aria-pressed={kind === k.name} onClick={() => setKind(kind === k.name ? null : k.name)}>
                    {k.icon && <span aria-hidden="true">{k.icon}</span>}
                    {k.name}
                  </button>
                ))}
            </div>
            {kind && <p className="cpop-kind-what">{fiche.kinds.items.find((k) => k.name === kind)?.what}</p>}
          </div>
        )}

        {q && (
          <button className={`flash${flipped ? ' flipped' : ''}`} onClick={() => setFlipped((f) => !f)} aria-live="polite">
            <span className="cpop-label">
              🃏 {flipped ? 'Réponse' : 'Teste-toi'} <LevelTag level={q.level} />
            </span>
            <span className="flash-text">{flipped ? q.a : q.q}</span>
            <span className="flash-hint">{flipped ? 'Clique pour revoir la question' : 'Clique pour voir la réponse'}</span>
          </button>
        )}

        <div className="popup-foot">
          <div className="row wrap" role="group" aria-label="Où j'en suis">
            {STATUSES.map((s) => (
              <button key={s} className={`btn${status === s ? ' btn-chapter' : ''}`} aria-pressed={status === s} onClick={() => setConceptStatus(slug, s)}>
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
          <div className="row wrap">
            {cards.length > 1 && (
              <button
                className="btn"
                onClick={() => {
                  setCard((n) => n + 1);
                  setFlipped(false);
                }}
              >
                Autre question
              </button>
            )}
            {onQuiz && cards.length > 0 && (
              <button className="btn" onClick={() => onQuiz(slug)}>
                🎤 Quiz écrit
              </button>
            )}
            <Link to={`/concept/${slug}`} className="btn btn-chapter">
              Fiche complète →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
