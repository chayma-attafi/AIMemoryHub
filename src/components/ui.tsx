import type { ReactNode } from 'react';
import type { Level, Resource } from '../data/types';
import { LEVEL_INFO, LEVELS } from '../lib/levels';
import { STATUS_LABEL, type ConceptStatus } from '../lib/progress';
import { levelName, term } from '../lib/lang';

export function StatusPill({ status }: { status: ConceptStatus }) {
  return <span className={`pill pill-${status}`}>{STATUS_LABEL[status]}</span>;
}

/** Choix du niveau : trois boutons avec 1, 2 ou 3 barres. */
export function LevelPicker({ value, onChange, label, dark }: { value: Level; onChange: (l: Level) => void; label: string; dark?: boolean }) {
  return (
    <div className={`level-picker${dark ? ' dark' : ''}`} role="radiogroup" aria-label={label}>
      {LEVELS.map((l, i) => (
        <button key={l} role="radio" aria-checked={value === l} className={value === l ? 'on' : ''} onClick={() => onChange(l)} title={LEVEL_INFO[l].pitch}>
          <span className="bars" aria-hidden="true">
            {[0, 1, 2].map((b) => (
              <i key={b} className={b <= i ? 'full' : ''} style={{ height: 5 + b * 4 }} />
            ))}
          </span>
          {levelName(l)}
        </button>
      ))}
    </div>
  );
}

export function LevelTag({ level }: { level: Level }) {
  return <span className={`level-tag lt-${LEVELS.indexOf(level)}`}>{levelName(level)}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function ResourceRow({ r, children }: { r: Resource; children?: ReactNode }) {
  return (
    <div className="resource-row">
      <span className="source-tag">{term(r.source)}</span>
      <div className="grow">
        <a href={r.url} target="_blank" rel="noreferrer" className="resource-title">
          {r.title}
        </a>
        <div className="muted small">
          {term(r.type)} · {levelName(r.level)} — {r.description}
        </div>
      </div>
      {children}
    </div>
  );
}
