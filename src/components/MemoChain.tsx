import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAINS } from '../data/chains';
import { useProgress } from '../lib/progress';

/**
 * La chaîne mémo d'un chapitre : des maillons à retenir dans l'ordre.
 * « Me tester » cache les mots : on clique sur chaque maillon pour vérifier.
 */
export function MemoChain({ id, compact, onOpen }: { id: string; compact?: boolean; onOpen?: (slug: string) => void }) {
  const chain = CHAINS[id];
  const { conceptStatus } = useProgress();
  const [testing, setTesting] = useState(false);
  const [shown, setShown] = useState<Set<number>>(new Set());
  if (!chain) return null;

  const toggleTest = () => {
    setTesting((t) => !t);
    setShown(new Set());
  };
  const reveal = (i: number) => setShown((s) => new Set(s).add(i));
  const allShown = shown.size === chain.links.length;

  return (
    <div className={`memo${compact ? ' memo-compact' : ''}`}>
      <div className="memo-head">
        <p className="memo-phrase">« {chain.mnemonic} »</p>
        <button className={`btn memo-test${testing ? ' on' : ''}`} onClick={testing && allShown ? () => setShown(new Set()) : toggleTest} aria-pressed={testing}>
          {testing ? (allShown ? '✓ Bravo, recommencer' : 'Tout afficher') : '🙈 Me tester'}
        </button>
      </div>

      <ol className="chain" style={{ ['--n' as string]: chain.links.length }}>
        {chain.links.map((l, i) => {
          const hidden = testing && !shown.has(i);
          const ok = l.slug && conceptStatus(l.slug) === 'maitrise';
          const body = (
            <>
              <span className={`chain-node${ok ? ' ok' : ''}`} style={{ ['--i' as string]: i }}>
                <span className="chain-icon" aria-hidden="true">
                  {l.icon}
                </span>
                <span className="chain-num">{i + 1}</span>
              </span>
              <span className="chain-word">{hidden ? '?' : l.word}</span>
              {!compact && <span className="chain-hint">{hidden ? ' ' : l.hint}</span>}
            </>
          );
          return (
            <li key={i} className="chain-link">
              {testing ? (
                <button className={`chain-btn${hidden ? ' hidden' : ''}`} onClick={() => reveal(i)} aria-label={hidden ? `Révéler le maillon ${i + 1}` : l.word}>
                  {body}
                </button>
              ) : l.slug && onOpen ? (
                <button className="chain-btn" onClick={() => onOpen(l.slug!)} title={`Voir : ${l.word}`}>
                  {body}
                </button>
              ) : l.slug ? (
                <Link to={`/concept/${l.slug}`} className="chain-btn" title={`Ouvrir : ${l.word}`}>
                  {body}
                </Link>
              ) : (
                <span className="chain-btn">{body}</span>
              )}
              {i < chain.links.length - 1 && <span className="chain-arrow" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      {chain.loop && (
        <div className="chain-loop" aria-label={`En boucle : ${chain.loop}`}>
          <span>↺ {chain.loop}</span>
        </div>
      )}
    </div>
  );
}
