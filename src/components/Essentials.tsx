import { useState, type ReactElement } from 'react';
import { ESSENTIALS } from '../data/essentials';
import type { Level } from '../data/types';
import { tr } from '../lib/lang';

/**
 * L'essentiel d'un chapitre, une notion à la fois : un grand schéma, une idée
 * en une phrase, la formule. Le détail (exemple, piège) attend un clic.
 */
export function Essentials({ id, level, onOpen }: { id: string; level: Level; onOpen: (slug: string) => void }) {
  const [i, setI] = useState(0);
  const items = (ESSENTIALS[id]?.items ?? []).filter((e) => e.level === level);
  if (!items.length) return null;

  const k = Math.min(i, items.length - 1);
  const e = items[k];

  return (
    <div className="ess">
      <ol className="ess-steps" aria-label={tr('Les notions', 'The notions')}>
        {items.map((x, n) => (
          <li key={x.title}>
            <button className={n === k ? 'on' : n < k ? 'done' : ''} aria-current={n === k ? 'step' : undefined} onClick={() => setI(n)}>
              <span>{n + 1}</span>
              {x.title}
            </button>
          </li>
        ))}
      </ol>

      <article className="ess-stage" key={e.title}>
        <div className="ess-viz">
          <Viz id={e.viz} />
        </div>
        <div className="ess-text">
          <span className="ess-count">
            {k + 1} / {items.length}
          </span>
          <h3>{e.title}</h3>
          <p className="ess-gist">{e.gist}</p>
          {e.plain ? <p className="ess-plain">{e.plain}</p> : <code className="ess-formula">{e.formula}</code>}
          {e.term && (
            <span className="ess-term">
              {tr('En entretien, on dit :', 'In an interview, say:')} <b>{e.term}</b>
            </span>
          )}
          <details className="ess-details">
            <summary>{e.plain ? tr('Pour plus tard : la formule et le piège', 'For later: the formula and the trap') : tr('Exemple et piège', 'Example and trap')}</summary>
            {e.plain && <code className="ess-formula">{e.formula}</code>}
            <p className="ess-meaning">{e.meaning}</p>
            <pre className="ess-example">{e.example}</pre>
            <p className="ess-trap">
              <b>{tr('Piège', 'Trap')}</b> {e.trap}
            </p>
            <button className="ess-more" onClick={() => onOpen(e.slug)}>
              {tr('Voir le concept →', 'See the concept →')}
            </button>
          </details>
        </div>
      </article>

      <div className="ess-nav">
        <button className="btn" onClick={() => setI(k - 1)} disabled={k === 0}>
          {tr('← Précédent', '← Previous')}
        </button>
        <button className="btn btn-chapter" onClick={() => setI(k + 1)} disabled={k === items.length - 1}>
          {tr('Suivant →', 'Next →')}
        </button>
      </div>
    </div>
  );
}
/* ───────────── Schémas ───────────── */

const W = 200;
const H = 100;
const curve = (f: (x: number) => number, a = 12, b = 188, step = 4) => {
  const pts: string[] = [];
  for (let x = a; x <= b; x += step) pts.push(`${x},${f(x).toFixed(1)}`);
  return pts.join(' ');
};

function Viz({ id }: { id: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true">
      <defs>
        <marker id="ess-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
        </marker>
      </defs>
      {VIZ[id]?.() ?? null}
    </svg>
  );
}

const valley = (x: number) => 86 - 0.0085 * (x - 100) ** 2;
const bell = (x: number) => 86 - 68 * Math.exp(-((x - 100) ** 2) / (2 * 26 ** 2));
const nlog = (x: number) => {
  const p = (x - 10) / 180; // x = 10..190 → p = 0..1
  return 10 + (-Math.log(Math.max(p, 0.02)) / 3.9) * 76;
};

const VIZ: Record<string, () => ReactElement> = {
  dot: () => (
    <g className="ink">
      <line x1="30" y1="86" x2="170" y2="66" className="v-a" markerEnd="url(#ess-arrow)" />
      <line x1="30" y1="86" x2="120" y2="18" className="v-b" markerEnd="url(#ess-arrow)" />
      <path d="M70,80 A42,42 0 0,0 64,60" className="v-arc" />
      <text x="76" y="68" className="v-t">θ</text>
      <text x="174" y="64" className="v-t">a</text>
      <text x="124" y="16" className="v-t">b</text>
    </g>
  ),
  matmul: () => (
    <g className="ink">
      <rect x="14" y="20" width="64" height="48" className="v-box" />
      <text x="46" y="48" className="v-c">W</text>
      <text x="46" y="84" className="v-s v-mid">m × n</text>
      <text x="88" y="48" className="v-c">·</text>
      <rect x="98" y="12" width="16" height="64" className="v-box v-acc" />
      <text x="106" y="48" className="v-c v-sm">x</text>
      <text x="106" y="92" className="v-s v-mid">n × 1</text>
      <text x="128" y="48" className="v-c">=</text>
      <rect x="144" y="20" width="16" height="48" className="v-box v-ok" />
      <text x="152" y="48" className="v-c v-sm">y</text>
      <text x="152" y="84" className="v-s v-mid">m × 1</text>
    </g>
  ),
  gauss: () => (
    <g className="ink">
      <polygon points={`74,86 ${curve(bell, 74, 126, 2)} 126,86`} className="v-fill" />
      <polyline points={curve(bell, 12, 188, 2)} className="v-line" />
      <line x1="12" y1="86" x2="188" y2="86" className="v-axis" />
      <line x1="100" y1="18" x2="100" y2="86" className="v-dash" />
      <text x="100" y="98" className="v-s v-mid">{tr('la moyenne', 'the average')}</text>
      <text x="100" y="66" className="v-s v-mid v-strong">{tr('la plupart', 'most')}</text>
      <text x="26" y="78" className="v-s v-mid">rare</text>
      <text x="174" y="78" className="v-s v-mid">rare</text>
    </g>
  ),
  bayes: () => (
    <g className="ink">
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={12 + i * 16} y="26" width="12" height="28" rx="3" className={i === 0 ? 'v-ok-f' : 'v-bad-f'} />
      ))}
      <text x="18" y="70" className="v-s v-mid">1</text>
      <text x="18" y="82" className="v-s v-mid">{tr('malade', 'sick')}</text>
      <text x="112" y="70" className="v-s v-mid">{tr('≈ 10 faux positifs', '≈ 10 false positives')}</text>
      <text x="100" y="97" className="v-c v-sm">{tr('1 / 11 ≈ 9 %', '1 / 11 ≈ 9%')}</text>
    </g>
  ),
  logloss: () => (
    <g className="ink">
      <line x1="10" y1="86" x2="190" y2="86" className="v-axis" />
      <polyline points={curve(nlog, 14, 190, 2)} className="v-line" />
      <circle cx={10 + 0.1 * 180} cy={nlog(10 + 0.1 * 180)} r="4" className="v-bad-f" />
      <text x="34" y="48" className="v-s">{tr('p = 0,1 → 2,30', 'p = 0.1 → 2.30')}</text>
      <circle cx={10 + 0.9 * 180} cy={nlog(10 + 0.9 * 180)} r="4" className="v-ok-f" />
      <text x="128" y="74" className="v-s">{tr('p = 0,9 → 0,11', 'p = 0.9 → 0.11')}</text>
      <text x="100" y="98" className="v-s v-mid">{tr('p(bonne classe) →', 'p(correct class) →')}</text>
    </g>
  ),
  gradient: () => (
    <g className="ink">
      {[14, 28, 42, 56].map((r) => (
        <ellipse key={r} cx="64" cy="54" rx={r * 1.5} ry={r * 0.75} className="v-level" />
      ))}
      <circle cx="64" cy="54" r="2.5" className="v-ok-f" />
      <circle cx="106" cy="66" r="3" className="v-dot" />
      <line x1="106" y1="66" x2="140" y2="88" className="v-a" markerEnd="url(#ess-arrow)" />
      <line x1="106" y1="66" x2="78" y2="48" className="v-ok" markerEnd="url(#ess-arrow)" />
      <text x="146" y="90" className="v-t">∇f</text>
      <text x="58" y="40" className="v-t v-okt">−∇f</text>
    </g>
  ),
  chain: () => (
    <g className="ink">
      {[
        ['w', 18],
        ['z', 74],
        ['y', 130],
        ['L', 182],
      ].map(([t, x]) => (
        <g key={t as string}>
          <circle cx={x as number} cy="36" r="13" className="v-box" />
          <text x={x as number} y="41" className="v-c v-sm">
            {t}
          </text>
        </g>
      ))}
      {[18, 74, 130].map((x) => (
        <line key={x} x1={x + 15} y1="36" x2={x + 40} y2="36" className="v-line" markerEnd="url(#ess-arrow)" />
      ))}
      <path d="M176,58 C150,80 44,80 22,58" className="v-a" markerEnd="url(#ess-arrow)" />
      <text x="46" y="70" className="v-s v-mid">∂z/∂w</text>
      <text x="102" y="70" className="v-s v-mid">∂y/∂z</text>
      <text x="158" y="70" className="v-s v-mid">∂L/∂y</text>
    </g>
  ),
  descent: () => {
    const good = [24, 50, 70, 84, 93, 98];
    const bad = [70, 136, 52, 160];
    return (
      <g className="ink">
        <polyline points={curve(valley)} className="v-line" />
        <polyline points={good.map((x) => `${x},${valley(x).toFixed(1)}`).join(' ')} className="v-ok v-path" />
        {good.map((x) => (
          <circle key={x} cx={x} cy={valley(x)} r="3" className="v-ok-f" />
        ))}
        <polyline points={bad.map((x) => `${x},${valley(x).toFixed(1)}`).join(' ')} className="v-a v-path" />
        {bad.map((x) => (
          <circle key={x} cx={x} cy={valley(x)} r="3" className="v-bad-f" />
        ))}
        <text x="14" y="98" className="v-s v-okt">{tr('bon pas ✓', 'good step ✓')}</text>
        <text x="190" y="98" className="v-s v-badt v-end">{tr('pas trop grand ✗', 'step too big ✗')}</text>
      </g>
    );
  },
  kl: () => (
    <g className="ink">
      <line x1="20" y1="80" x2="180" y2="80" className="v-axis" />
      {[
        { x: 40, p: 0.5, q: 0.9, t: 'x₁' },
        { x: 120, p: 0.5, q: 0.1, t: 'x₂' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={80 - b.p * 64} width="18" height={b.p * 64} className="v-box v-acc" />
          <rect x={b.x + 22} y={80 - b.q * 64} width="18" height={b.q * 64} className="v-bad-f" />
          <text x={b.x + 20} y="94" className="v-s v-mid">
            {b.t}
          </text>
        </g>
      ))}
      <rect x="150" y="10" width="9" height="9" className="v-box v-acc" />
      <text x="163" y="18" className="v-s">{tr('P vraie', 'true P')}</text>
      <rect x="150" y="24" width="9" height="9" className="v-bad-f" />
      <text x="163" y="32" className="v-s">{tr('Q modèle', 'model Q')}</text>
    </g>
  ),
  hessian: () => (
    <g className="ink">
      {[10, 20, 30].map((r) => (
        <ellipse key={r} cx="104" cy="50" rx={r * 3} ry={r * 0.75} className="v-level" />
      ))}
      <circle cx="104" cy="50" r="2.5" className="v-ok-f" />
      <polyline points="18,36 30,70 44,32 58,66 72,36 86,61 98,44 104,50" className="v-a v-path" />
      <text x="104" y="96" className="v-s v-mid">zigzag</text>
    </g>
  ),
  svd: () => (
    <g className="ink">
      <rect x="10" y="20" width="44" height="44" className="v-box v-mix" />
      <text x="32" y="47" className="v-c v-sm">A</text>
      <text x="64" y="47" className="v-c">=</text>
      <rect x="76" y="20" width="22" height="44" className="v-box" />
      <rect x="76" y="20" width="8" height="44" className="v-acc" />
      <text x="87" y="78" className="v-s v-mid">U</text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={106 + i * 8} y={20 + i * 8} width="8" height="8" className="v-dot" opacity={1 - i * 0.25} />
      ))}
      <rect x="106" y="20" width="32" height="32" className="v-box" style={{ fill: 'none' }} />
      <text x="122" y="78" className="v-s v-mid">Σ</text>
      <rect x="146" y="20" width="44" height="22" className="v-box" />
      <rect x="146" y="20" width="44" height="8" className="v-acc" />
      <text x="168" y="56" className="v-s v-mid">Vᵀ</text>
    </g>
  ),
  'dot-simple': () => (
    <g className="ink">
      <line x1="16" y1="80" x2="80" y2="20" className="v-ok" markerEnd="url(#ess-arrow)" />
      <line x1="16" y1="80" x2="92" y2="32" className="v-ok" markerEnd="url(#ess-arrow)" />
      <text x="70" y="14" className="v-s">{tr('chat', 'cat')}</text>
      <text x="94" y="40" className="v-s">{tr('chien', 'dog')}</text>
      <text x="50" y="97" className="v-s v-mid v-okt">{tr('se ressemblent', 'similar')}</text>
      <line x1="120" y1="80" x2="150" y2="16" className="v-line" markerEnd="url(#ess-arrow)" />
      <line x1="120" y1="80" x2="190" y2="80" className="v-a" markerEnd="url(#ess-arrow)" />
      <text x="154" y="18" className="v-s">{tr('chat', 'cat')}</text>
      <text x="178" y="72" className="v-s v-end">{tr('voiture', 'car')}</text>
      <text x="155" y="97" className="v-s v-mid v-badt">{tr('sans rapport', 'unrelated')}</text>
    </g>
  ),
  layer: () => {
    const ins = [14, 34, 54, 74];
    const outs = [30, 58];
    return (
      <g className="ink">
        {ins.map((y) => outs.map((o) => <line key={`${y}-${o}`} x1="52" y1={y} x2="148" y2={o} className="v-level" />))}
        {ins.map((y) => (
          <circle key={y} cx="52" cy={y} r="7" className="v-box v-acc" />
        ))}
        {outs.map((y) => (
          <circle key={y} cx="148" cy={y} r="9" className="v-box v-ok" />
        ))}
        <text x="52" y="96" className="v-s v-mid">{tr('entrée', 'input')}</text>
        <text x="148" y="80" className="v-s v-mid">{tr('sortie', 'output')}</text>
        <text x="100" y="9" className="v-s v-mid">{tr('les réglages', 'the knobs')}</text>
      </g>
    );
  },
  slope: () => {
    const hill = (x: number) => 84 - 62 * Math.exp(-((x - 120) ** 2) / (2 * 34 ** 2));
    return (
      <g className="ink">
        <polyline points={curve(hill, 10, 190, 3)} className="v-line" />
        <circle cx="80" cy={hill(80)} r="5" className="v-dot" />
        <line x1="84" y1={hill(80) - 6} x2="104" y2={hill(104) - 8} className="v-a" markerEnd="url(#ess-arrow)" />
        <line x1="74" y1={hill(80) + 2} x2="52" y2={hill(52) - 2} className="v-ok" markerEnd="url(#ess-arrow)" />
        <text x="112" y={hill(104) - 10} className="v-s v-badt">{tr('ça monte', 'uphill')}</text>
        <text x="14" y="97" className="v-s v-okt">{tr('on descend', 'downhill')}</text>
      </g>
    );
  },
  fast: () => (
    <g className="ink">
      <text x="10" y="18" className="v-s">{tr('boucle : un par un', 'loop: one by one')}</text>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={10 + i * 22} y="24" width="18" height="18" rx="3" className={i === 0 ? 'v-bad-f' : 'v-box'} />
      ))}
      <text x="10" y="64" className="v-s">{tr("NumPy : tout d'un coup", 'NumPy: all at once')}</text>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={10 + i * 22} y="70" width="18" height="18" rx="3" className="v-ok-f" />
      ))}
    </g>
  ),
  broadcast: () => (
    <g className="ink">
      {[0, 1, 2].map((r) => (
        <rect key={r} x="14" y={22 + r * 18} width="16" height="16" className="v-box v-acc" />
      ))}
      <text x="22" y="90" className="v-s v-mid">(3,1)</text>
      <text x="42" y="52" className="v-c">+</text>
      {[0, 1, 2, 3].map((c) => (
        <rect key={c} x={54 + c * 18} y="40" width="16" height="16" className="v-box v-ok" />
      ))}
      <text x="88" y="90" className="v-s v-mid">(1,4)</text>
      <text x="134" y="52" className="v-c">=</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={146 + c * 12} y={26 + r * 12} width="10" height="10" className="v-box v-mix" />),
      )}
      <text x="168" y="90" className="v-s v-mid">(3,4)</text>
    </g>
  ),
};
