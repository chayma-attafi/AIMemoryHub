import { useState } from 'react';
import type { Concept, Level } from '../data/types';
import { fitsLevel, LEVELS } from '../lib/levels';
import { KindDemo } from './KindDemo';
import { LevelTag } from './ui';

type Kinds = NonNullable<Concept['kinds']>;

/**
 * Les types d'un concept en arbre : le concept en haut, une branche par niveau,
 * les techniques enfilées comme des perles. Seuls les noms sont visibles ;
 * l'explication s'ouvre au clic.
 */
export function KindsMap({ root, kinds, level, slug }: { root: string; kinds: Kinds; level: Level; slug?: string }) {
  // Le premier type est ouvert d'office : l'explication est visible sans chercher.
  const [sel, setSel] = useState<string | null>(kinds.items[0]?.name ?? null);
  const branches = LEVELS.map((l) => ({ level: l, items: kinds.items.filter((k) => (k.level ?? 'Débutant') === l) })).filter((b) => b.items.length);
  const picked = kinds.items.find((k) => k.name === sel);
  let n = 0;

  return (
    <div className="kmap">
      <div className="kmap-root">
        <span className="kmap-root-label">{kinds.title.replace(/^Les /, '')}</span>
        <b>{root}</b>
        <span className="kmap-count">{kinds.items.length} types</span>
      </div>

      <div className="kmap-branches" style={{ ['--cols' as string]: branches.length }}>
        {branches.map((b) => (
          <div key={b.level} className={`kmap-col lv-${LEVELS.indexOf(b.level)}${fitsLevel(b.level, level) ? '' : ' kmap-later'}`}>
            <div className="kmap-head">
              <span className="bars" aria-hidden="true">
                {[0, 1, 2].map((x) => (
                  <i key={x} className={x <= LEVELS.indexOf(b.level) ? 'full' : ''} style={{ height: 5 + x * 4 }} />
                ))}
              </span>
              {b.level}
            </div>
            <ul className="kmap-beads">
              {b.items.map((k) => {
                n += 1;
                const on = k.name === sel;
                return (
                  <li key={k.name}>
                    <button className={`kmap-bead${on ? ' on' : ''}`} aria-pressed={on} onClick={() => setSel(on ? null : k.name)}>
                      <span className="kmap-icon" aria-hidden="true">
                        {k.icon ?? n}
                      </span>
                      {k.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className={`kmap-detail${picked ? ' open' : ''}`} aria-live="polite">
        {picked ? (
          <>
            <span className="kmap-detail-icon" aria-hidden="true">
              {picked.icon ?? '•'}
            </span>
            <div className="grow">
              <div className="kmap-detail-head">
                <b>{picked.name}</b>
                <LevelTag level={picked.level ?? 'Débutant'} />
              </div>
              <p>{picked.what}</p>
              {picked.example && <pre className="kind-ex">{picked.example}</pre>}
              {slug && <KindDemo slug={slug} kind={picked.name} />}
            </div>
            <button className="kmap-x" onClick={() => setSel(null)} aria-label="Fermer l'explication">
              ×
            </button>
          </>
        ) : (
          <span className="muted small">👆 Clique sur un type pour voir son explication et un exemple.</span>
        )}
      </div>
    </div>
  );
}
