import { useState } from 'react';

/**
 * Petites démonstrations visuelles d'un type, affichées sous son explication.
 * Pour l'instant : les stratégies de décodage (sampling).
 */
export function KindDemo({ slug, kind }: { slug: string; kind: string }) {
  if (slug === 'sampling') return <SamplingDemo key={kind} kind={kind} />;
  return null;
}

type State = 'chosen' | 'kept' | 'out' | 'banned';
type Row = { tok: string; p: number; state: State; note?: string };

// « Le chat mange ___ » : ce que le modèle propose pour le mot suivant.
const BASE = [
  { tok: 'la', p: 0.4 },
  { tok: 'une', p: 0.22 },
  { tok: 'du', p: 0.15 },
  { tok: 'ses', p: 0.1 },
  { tok: 'des', p: 0.08 },
  { tok: 'vite', p: 0.05 },
];

const norm = (rows: Row[]) => {
  const s = rows.filter((r) => r.state !== 'out' && r.state !== 'banned').reduce((a, r) => a + r.p, 0);
  return rows.map((r) => (r.state === 'out' || r.state === 'banned' ? { ...r, p: 0 } : { ...r, p: r.p / s }));
};

const TEMPS = [0.3, 1, 2];

function SamplingDemo({ kind }: { kind: string }) {
  const [t, setT] = useState(1);
  const kept = (n: number) => BASE.map((b, i): Row => ({ ...b, state: i < n ? 'kept' : 'out' }));
  let rows: Row[] = BASE.map((b) => ({ ...b, state: 'kept' }));
  let caption = '';

  if (kind === 'Greedy') {
    rows = BASE.map((b, i) => ({ ...b, state: i === 0 ? 'chosen' : 'out' }));
    caption = 'On prend toujours le plus probable : « la ». Même question → même réponse, à chaque fois.';
  } else if (kind === 'Température') {
    const w = BASE.map((b) => b.p ** (1 / t));
    const s = w.reduce((a, x) => a + x, 0);
    rows = BASE.map((b, i) => ({ ...b, p: w[i] / s, state: 'kept' }));
    caption =
      t < 1
        ? 'Température basse : « la » écrase tout. Le modèle devient prudent et prévisible.'
        : t > 1
          ? 'Température haute : les barres s’égalisent. Même « vite » a ses chances : plus créatif, plus risqué.'
          : 'Température 1 : les probabilités du modèle telles quelles.';
  } else if (kind === 'Top-k') {
    rows = norm(kept(3));
    caption = 'k = 3 : on garde les 3 premiers mots, on jette le reste, puis on tire au sort parmi les 3.';
  } else if (kind === 'Top-p (nucleus)') {
    rows = norm(kept(4));
    caption = 'p = 85 % : on additionne les mots du plus probable au moins probable jusqu’à 85 % (40 + 22 + 15 + 10 = 87 %). Ici 4 mots. Si le modèle était sûr de lui, 1 seul suffirait.';
  } else if (kind === 'Beam search') {
    rows = BASE.map((b, i) => ({ ...b, state: i < 2 ? 'chosen' : 'out', note: i === 0 ? '→ « la souris »' : i === 1 ? '→ « une pomme »' : undefined }));
    caption = 'On ne choisit pas encore : on garde 2 débuts de phrase et on continue chacun. À la fin, on prend la phrase entière la plus probable.';
  } else if (kind === 'Pénalité de répétition') {
    rows = norm(BASE.map((b, i) => ({ ...b, p: i === 0 ? b.p / 3 : b.p, state: 'kept', note: i === 0 ? 'déjà utilisé ↓' : undefined })));
    caption = '« la » a déjà été écrit plus haut : sa probabilité est divisée. Le texte tourne moins en rond.';
  } else if (kind === 'Décodage contraint') {
    rows = norm(BASE.map((b) => ({ ...b, state: b.tok === 'vite' || b.tok === 'ses' ? 'banned' : 'kept' })));
    caption = 'Une règle (ici : « un article seulement ») interdit certains mots : ils tombent à 0. Même principe pour forcer un JSON valide.';
  } else return null;

  const max = Math.max(...rows.map((r) => r.p));

  return (
    <div className="kdemo">
      <div className="kdemo-head">
        <span className="kdemo-prompt">
          Le chat mange <b>___</b>
        </span>
        {kind === 'Température' && (
          <span className="kdemo-temps" role="group" aria-label="Température">
            {TEMPS.map((x) => (
              <button key={x} className={`chip${t === x ? ' chip-on' : ''}`} aria-pressed={t === x} onClick={() => setT(x)}>
                {x < 1 ? '❄️' : x > 1 ? '🔥' : '🌡️'} T = {x}
              </button>
            ))}
          </span>
        )}
      </div>
      <ul className="kdemo-bars">
        {rows.map((r) => (
          <li key={r.tok} className={`kd-${r.state}`}>
            <span className="kdemo-tok">{r.tok}</span>
            <span className="kdemo-track">
              <span className="kdemo-bar" style={{ width: `${max ? (r.p / max) * 100 : 0}%` }} />
            </span>
            <span className="kdemo-pct">{r.state === 'banned' ? '🚫' : r.state === 'out' ? '—' : `${Math.round(r.p * 100)} %`}</span>
            {r.note && <span className="kdemo-note">{r.note}</span>}
          </li>
        ))}
      </ul>
      <p className="kdemo-cap">{caption}</p>
    </div>
  );
}
