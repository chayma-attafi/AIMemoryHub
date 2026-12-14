import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAINS } from '../data/chains';
import { useProgress } from '../lib/progress';
import { tr } from '../lib/lang';

/**
 * La chaîne mémo d'un chapitre : une frise d'étapes à retenir dans l'ordre.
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
    <div className={`memo tl-wrap${compact ? ' memo-compact' : ''}`}>
      <div className="tl-head">
        <p className="tl-phrase">{chain.mnemonic}</p>
        <button className={`tl-test${testing ? ' on' : ''}`} onClick={testing && allShown ? () => setShown(new Set()) : toggleTest} aria-pressed={testing}>
          {testing ? (allShown ? tr('Recommencer', 'Start over') : tr('Tout afficher', 'Show all')) : tr('Me tester', 'Test me')}
        </button>
      </div>

      <ol className="tl" style={{ ['--n' as string]: chain.links.length }}>
        {chain.links.map((l, i) => {
          const hidden = testing && !shown.has(i);
          const ok = l.slug && conceptStatus(l.slug) === 'maitrise';
          const body = (
            <>
              <span className={`tl-dot${ok ? ' ok' : ''}`} aria-hidden="true" />
              <span className="tl-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="tl-word">{hidden ? '?' : l.word}</span>
              <span className="tl-hint">{hidden ? '\u00a0' : l.hint}</span>
            </>
          );
          return (
            <li key={i} className="tl-step">
              {testing ? (
                <button className={`tl-btn${hidden ? ' hidden' : ''}`} onClick={() => reveal(i)} aria-label={hidden ? `${tr("Révéler l'étape", 'Reveal step')} ${i + 1}` : l.word}>
                  {body}
                </button>
              ) : l.slug && onOpen ? (
                <button className="tl-btn" onClick={() => onOpen(l.slug!)} title={`Voir : ${l.word}`}>
                  {body}
                </button>
              ) : l.slug ? (
                <Link to={`/concept/${l.slug}`} className="tl-btn" title={`${tr('Ouvrir', 'Open')}: ${l.word}`}>
                  {body}
                </Link>
              ) : (
                <span className="tl-btn">{body}</span>
              )}
            </li>
          );
        })}
      </ol>

      {chain.loop && <p className="tl-loop">↻ {tr('En boucle :', 'On a loop:')} {chain.loop}</p>}
    </div>
  );
}