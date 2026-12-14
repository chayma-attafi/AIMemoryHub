import { useState } from 'react';
import type { Concept, Level } from '../data/types';
import { LEVELS } from '../lib/levels';
import { KindDemo } from './KindDemo';
import { LevelTag } from './ui';
import { levelName, tr } from '../lib/lang';

type Kinds = NonNullable<Concept['kinds']>;

const levelOf = (k: Kinds['items'][number]): Level => k.level ?? 'Beginner';

/**
 * Les types d'un concept en roadmap, un niveau à la fois : on choisit le niveau,
 * on suit les étapes, l'étape choisie s'explique à droite.
 */
export function KindsMap({ kinds, level, slug }: { root?: string; kinds: Kinds; level: Level; slug?: string }) {
  const present = LEVELS.filter((l) => kinds.items.some((k) => levelOf(k) === l));
  // Le niveau de l'utilisateur s'il a des types, sinon le plus proche en dessous, sinon le premier.
  const start = present.includes(level) ? level : ([...present].reverse().find((l) => LEVELS.indexOf(l) < LEVELS.indexOf(level)) ?? present[0]);
  const [view, setView] = useState<Level>(start);
  const steps = kinds.items.filter((k) => levelOf(k) === view);
  const [sel, setSel] = useState<string>(steps[0]?.name ?? '');
  const picked = steps.find((k) => k.name === sel) ?? steps[0];

  const choose = (l: Level) => {
    setView(l);
    setSel(kinds.items.find((k) => levelOf(k) === l)?.name ?? '');
  };

  return (
    <div className="rm-wrap">
      {present.length > 1 && (
        <div className="rm-levels" role="tablist" aria-label={tr('Niveau des types', 'Type level')}>
          {present.map((l) => (
            <button key={l} role="tab" aria-selected={view === l} className={`rm-lv lv-${LEVELS.indexOf(l)}${view === l ? ' on' : ''}`} onClick={() => choose(l)}>
              {levelName(l)}
              <span>{kinds.items.filter((k) => levelOf(k) === l).length}</span>
            </button>
          ))}
        </div>
      )}

      <div className="rm">
        <div className={`rm-path rm-stage lv-${LEVELS.indexOf(view)}`}>
          <ol className="rm-steps">
            {steps.map((k, n) => {
              const on = k.name === picked?.name;
              return (
                <li key={k.name}>
                  <button className={`rm-step${on ? ' on' : ''}`} aria-pressed={on} onClick={() => setSel(k.name)}>
                    <span className="rm-num">{n + 1}</span>
                    <span className="rm-name">{k.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {picked && (
          <div className="rm-detail" aria-live="polite" key={picked.name}>
            <div className="rm-detail-head">
              <b>{picked.name}</b>
              <LevelTag level={levelOf(picked)} />
            </div>
            <p>{picked.what}</p>
            {picked.example && <pre className="kind-ex">{picked.example}</pre>}
            {slug && <KindDemo slug={slug} kind={picked.name} />}
          </div>
        )}
      </div>
    </div>
  );
}
