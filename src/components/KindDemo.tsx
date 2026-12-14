import { useState } from 'react';
import { tr } from '../lib/lang';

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
const TOKS = tr(['la', 'une', 'du', 'ses', 'des', 'vite'], ['the', 'a', 'some', 'its', 'fish', 'fast']);
const BASE = [0.4, 0.22, 0.15, 0.1, 0.08, 0.05].map((p, i) => ({ tok: TOKS[i], p }));
/** Mots interdits par la règle du décodage contraint. */
const BANNED = tr([3, 5], [4, 5]);
const is = (kind: string, fr: string, en: string) => kind === fr || kind === en;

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
    caption = tr('On prend toujours le plus probable : « la ». Même question → même réponse, à chaque fois.', 'Always take the most likely word: “the”. Same question → same answer, every time.');
  } else if (is(kind, 'Température', 'Temperature')) {
    const w = BASE.map((b) => b.p ** (1 / t));
    const s = w.reduce((a, x) => a + x, 0);
    rows = BASE.map((b, i) => ({ ...b, p: w[i] / s, state: 'kept' }));
    caption =
      t < 1
        ? tr('Température basse : « la » écrase tout. Le modèle devient prudent et prévisible.', 'Low temperature: “the” crushes everything. The model becomes cautious and predictable.')
        : t > 1
          ? tr('Température haute : les barres s’égalisent. Même « vite » a ses chances : plus créatif, plus risqué.', 'High temperature: the bars even out. Even “fast” gets a chance: more creative, more risky.')
          : tr('Température 1 : les probabilités du modèle telles quelles.', 'Temperature 1: the model’s probabilities as they are.');
  } else if (kind === 'Top-k') {
    rows = norm(kept(3));
    caption = tr('k = 3 : on garde les 3 premiers mots, on jette le reste, puis on tire au sort parmi les 3.', 'k = 3: keep the top 3 words, drop the rest, then draw at random among the 3.');
  } else if (kind === 'Top-p (nucleus)') {
    rows = norm(kept(4));
    caption = tr('p = 85 % : on additionne les mots du plus probable au moins probable jusqu’à 85 % (40 + 22 + 15 + 10 = 87 %). Ici 4 mots. Si le modèle était sûr de lui, 1 seul suffirait.', 'p = 85%: add up words from most to least likely until reaching 85% (40 + 22 + 15 + 10 = 87%). Here 4 words. If the model were confident, 1 would be enough.');
  } else if (kind === 'Beam search') {
    rows = BASE.map((b, i) => ({ ...b, state: i < 2 ? 'chosen' : 'out', note: i === 0 ? tr('→ « la souris »', '→ “the mouse”') : i === 1 ? tr('→ « une pomme »', '→ “a pear”') : undefined }));
    caption = tr('On ne choisit pas encore : on garde 2 débuts de phrase et on continue chacun. À la fin, on prend la phrase entière la plus probable.', 'Don’t choose yet: keep 2 sentence starts and continue each. At the end, take the most likely full sentence.');
  } else if (is(kind, 'Pénalité de répétition', 'Repetition penalty')) {
    rows = norm(BASE.map((b, i) => ({ ...b, p: i === 0 ? b.p / 3 : b.p, state: 'kept', note: i === 0 ? tr('déjà utilisé ↓', 'already used ↓') : undefined })));
    caption = tr('« la » a déjà été écrit plus haut : sa probabilité est divisée. Le texte tourne moins en rond.', '“the” was already written above: its probability is divided. The text loops less.');
  } else if (is(kind, 'Décodage contraint', 'Constrained decoding')) {
    rows = norm(BASE.map((b, i) => ({ ...b, state: BANNED.includes(i) ? 'banned' : 'kept' })));
    caption = tr('Une règle (ici : « un article seulement ») interdit certains mots : ils tombent à 0. Même principe pour forcer un JSON valide.', 'A rule (here: “a determiner only”) forbids some words: they drop to 0. Same idea to force valid JSON.');
  } else return null;

  const max = Math.max(...rows.map((r) => r.p));

  return (
    <div className="kdemo">
      <div className="kdemo-head">
        <span className="kdemo-prompt">
          {tr('Le chat mange', 'The cat eats')} <b>___</b>
        </span>
        {is(kind, 'Température', 'Temperature') && (
          <span className="kdemo-temps" role="group" aria-label={tr('Température', 'Temperature')}>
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
            <span className="kdemo-pct">{r.state === 'banned' ? '🚫' : r.state === 'out' ? '—' : `${Math.round(r.p * 100)}${tr(' %', '%')}`}</span>
            {r.note && <span className="kdemo-note">{r.note}</span>}
          </li>
        ))}
      </ul>
      <p className="kdemo-cap">{caption}</p>
    </div>
  );
}
