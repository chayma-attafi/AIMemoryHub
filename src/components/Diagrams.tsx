import { useId, type ReactNode } from 'react';
import { tr } from '../lib/lang';

/**
 * Un schéma explicatif par chapitre. Dessinés pour un fond sombre, dans un viewBox 520 × 300.
 * `c` est la couleur du chapitre.
 */

const TXT = '#CBD5E1';
const DIM = '#475569';

function Frame({ label, children }: { label: string; children: ReactNode; id?: string }) {
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={label} className="diagram">
      {children}
    </svg>
  );
}

function Box({ x, y, w, h, c, lines, filled }: { x: number; y: number; w: number; h: number; c: string; lines: string[]; filled?: boolean }) {
  const lh = 15;
  const top = y + h / 2 - ((lines.length - 1) * lh) / 2 + 4;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={filled ? c : '#0F172A'} stroke={c} strokeWidth={1.5} />
      <text textAnchor="middle" fontSize={12.5} fill={filled ? '#0B1020' : '#E2E8F0'} fontWeight={600}>
        {lines.map((l, i) => (
          <tspan key={l} x={x + w / 2} y={top + i * lh} fontWeight={i === 0 ? 700 : 400} fontSize={i === 0 ? 13 : 11.5}>
            {l}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Arrow({ d, c, flow }: { d: string; c: string; id?: string; flow?: boolean }) {
  // Un marqueur par flèche : la couleur de la pointe suit celle du trait dans tous les navigateurs.
  const mid = `arr-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <defs>
        <marker id={mid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={c} />
        </marker>
      </defs>
      <path d={d} fill="none" stroke={c} strokeWidth={2} markerEnd={`url(#${mid})`} className={flow ? 'flow' : undefined} />
    </g>
  );
}

function Fondations({ c }: { c: string }) {
  const id = 'fond';
  const steps = [
    [297.6, 117],
    [328.4, 179.8],
    [359.2, 217.5],
    [381.2, 229],
  ];
  return (
    <Frame id={id} label={tr('Vecteurs et descente de gradient', 'Vectors and gradient descent')}>
      <text x={30} y={30} fill={TXT} fontSize={13} fontWeight={700}>{tr("Représenter : des vecteurs", "Represent: vectors")}</text>
      <line x1={60} y1={240} x2={240} y2={240} stroke={DIM} />
      <line x1={60} y1={240} x2={60} y2={60} stroke={DIM} />
      <Arrow d="M60 240 L205 125" c={c} id={id} />
      <Arrow d="M60 240 L150 75" c="#E2E8F0" id={id} />
      <text x={212} y={124} fill={c} fontSize={15} fontWeight={700}>u</text>
      <text x={152} y={68} fill="#E2E8F0" fontSize={15} fontWeight={700}>v</text>
      <path d="M95 212 Q104 205 100 196" fill="none" stroke={TXT} />
      <text x={30} y={275} fill={TXT} fontSize={12}>{tr("u · v grand = vecteurs proches = sens proche", "large u · v = close vectors = close meaning")}</text>

      <text x={280} y={30} fill={TXT} fontSize={13} fontWeight={700}>{tr("Apprendre : descendre la pente", "Learn: walk down the slope")}</text>
      <path d="M280 70 Q390 390 500 70" fill="none" stroke={DIM} strokeWidth={2} />
      {steps.map(([x, y], i) => (
        <g key={i}>
          {i < steps.length - 1 && <Arrow d={`M${x + 4} ${y + 6} L${steps[i + 1][0] - 5} ${steps[i + 1][1] - 6}`} c={c} id={id} />}
          <circle cx={x} cy={y} r={7} fill={c} opacity={0.35 + i * 0.2} className={i === steps.length - 1 ? 'pulse' : undefined} />
        </g>
      ))}
      <text x={392} y={262} fill={c} fontSize={12} textAnchor="middle">{tr("minimum de la perte", "loss minimum")}</text>
      <text x={280} y={290} fill={TXT} fontSize={12}>{tr("θ ← θ − η · ∇perte", "θ ← θ − η · ∇loss")}</text>
    </Frame>
  );
}

function MachineLearning({ c }: { c: string }) {
  const id = 'ml';
  const a = [[60, 70], [90, 100], [70, 130], [110, 80], [130, 120], [95, 160], [150, 95], [50, 180]];
  const b = [[200, 200], [230, 160], [170, 230], [250, 230], [140, 250], [210, 120], [260, 100], [180, 170]];
  return (
    <Frame id={id} label={tr('Classification et frontière de décision', 'Classification and decision boundary')}>
      <text x={30} y={28} fill={TXT} fontSize={13} fontWeight={700}>{tr("Le modèle apprend une frontière", "The model learns a boundary")}</text>
      <line x1={30} y1={262} x2={290} y2={262} stroke={DIM} />
      <line x1={30} y1={262} x2={30} y2={45} stroke={DIM} />
      <line x1={40} y1={234} x2={270} y2={27} stroke="#E2E8F0" strokeWidth={2} strokeDasharray="6 5" />
      {a.map(([x, y]) => <circle key={`a${x}${y}`} cx={x} cy={y} r={6} fill={c} />)}
      {b.map(([x, y]) => <circle key={`b${x}${y}`} cx={x} cy={y} r={6} fill="none" stroke="#E2E8F0" strokeWidth={2} />)}
      <text x={30} y={288} fill={TXT} fontSize={12}>{tr("classe A ● · classe B ○ · frontière - - -", "class A ● · class B ○ · boundary - - -")}</text>
      {[
        ...tr([
          ['Données étiquetées', '(x, y) connus'],
          ['Entraînement', 'minimiser la perte'],
          ['Modèle f(x)', 'la règle apprise'],
          ['Prédiction', 'sur des données neuves'],
        ], [
          ['Labeled data', 'known (x, y)'],
          ['Training', 'minimize the loss'],
          ['Model f(x)', 'the learned rule'],
          ['Prediction', 'on fresh data'],
        ]),
      ].map((lines, i) => (
        <g key={lines[0]}>
          <Box x={330} y={20 + i * 68} w={170} h={48} c={c} lines={lines} filled={i === 2} />
          {i < 3 && <Arrow d={`M415 ${70 + i * 68} L415 ${86 + i * 68}`} c={c} id={id} />}
        </g>
      ))}
    </Frame>
  );
}

function DeepLearning({ c }: { c: string }) {
  const id = 'dl';
  const layers = [3, 4, 4, 2];
  const xs = [70, 190, 310, 430];
  const pos = layers.map((n, li) => Array.from({ length: n }, (_, i) => [xs[li], 140 + (i - (n - 1) / 2) * 52]));
  return (
    <Frame id={id} label={tr('Réseau de neurones : forward et backpropagation', 'Neural network: forward and backpropagation')}>
      {pos.slice(0, -1).map((layer, li) =>
        layer.flatMap(([x1, y1]) =>
          pos[li + 1].map(([x2, y2]) => <line key={`${li}-${x1}-${y1}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={DIM} strokeWidth={1} />),
        ),
      )}
      <path d="M70 140 L190 114 L310 166 L430 114" fill="none" stroke={c} strokeWidth={2.5} className="flow" />
      {pos.flat().map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={11} fill="#0F172A" stroke={c} strokeWidth={2} />)}
      {tr(['entrée', 'couche cachée', 'couche cachée', 'sortie'], ['input', 'hidden layer', 'hidden layer', 'output']).map((t, i) => (
        <text key={i} x={xs[i]} y={26} textAnchor="middle" fill={TXT} fontSize={12}>{t}</text>
      ))}
      <Arrow d="M70 250 L430 250" c={c} id={id} />
      <text x={250} y={244} textAnchor="middle" fill={c} fontSize={12.5} fontWeight={600}>{tr("forward : calculer la prédiction", "forward: compute the prediction")}</text>
      <Arrow d="M430 280 L70 280" c="#FB7185" id={id} />
      <text x={250} y={274} textAnchor="middle" fill="#FDA4AF" fontSize={12.5} fontWeight={600}>{tr("backprop : renvoyer l'erreur, ajuster les poids", "backprop: send the error back, adjust the weights")}</text>
    </Frame>
  );
}

function Transformers({ c }: { c: string }) {
  const tokens = tr(['Le', 'chat', "n'a", 'pas', 'mangé', 'car', 'il', 'était', 'malade'], ['The', 'cat', 'did', 'not', 'eat', 'because', 'it', 'was', 'sick']);
  const w = [0.15, 0.95, 0.05, 0.1, 0.3, 0.15, 0, 0.2, 0.35];
  const x = (i: number) => 38 + i * 56;
  const from = 6;
  return (
    <Frame id="tr" label={tr('Self-attention : le mot il regarde surtout chat', 'Self-attention: the word it mostly looks at cat')}>
      <text x={20} y={28} fill={TXT} fontSize={13} fontWeight={700}>{tr("« il » regarde tous les mots… surtout « chat »", "“it” looks at every word… mostly “cat”")}</text>
      {tokens.map((_, j) =>
        j === from ? null : (
          <path
            key={j}
            d={`M${x(from)} 188 Q${(x(from) + x(j)) / 2} ${188 - Math.abs(x(from) - x(j)) * 0.55} ${x(j)} 188`}
            fill="none"
            stroke={c}
            strokeWidth={1 + w[j] * 7}
            opacity={0.25 + w[j] * 0.75}
          />
        ),
      )}
      {tokens.map((t, i) => (
        <g key={t}>
          <rect x={x(i) - 25} y={190} width={50} height={30} rx={8} fill={i === 1 || i === from ? c : '#0F172A'} stroke={c} />
          <text x={x(i)} y={210} textAnchor="middle" fontSize={12.5} fill={i === 1 || i === from ? '#0B1020' : '#E2E8F0'} fontWeight={600}>
            {t}
          </text>
          {i !== from && (
            <text x={x(i)} y={238} textAnchor="middle" fontSize={10.5} fill={TXT}>
              {Math.round(w[i] * 100) / 100}
            </text>
          )}
        </g>
      ))}
      <text x={260} y={280} textAnchor="middle" fill={c} fontSize={14} fontFamily="JetBrains Mono, monospace">
        Attention(Q, K, V) = softmax(QKᵀ / √d) · V
      </text>
    </Frame>
  );
}

function Llm({ c }: { c: string }) {
  const id = 'llm';
  const stages = [
    ...tr([
      ['Pré-entraînement', 'prédire le token', 'suivant'],
      ['SFT', 'instruction', '→ réponse'],
      ['RLHF / DPO', 'préférences', 'humaines'],
      ['Assistant', 'utile, honnête,', 'sûr'],
    ], [
      ['Pre-training', 'predict the next', 'token'],
      ['SFT', 'instruction', '→ answer'],
      ['RLHF / DPO', 'human', 'preferences'],
      ['Assistant', 'helpful, honest,', 'harmless'],
    ]),
  ];
  const bars: [string, number][] = tr<[string, number][]>([['tapis', 0.46], ['canapé', 0.22], ['toit', 0.12], ['lit', 0.09]], [['mat', 0.46], ['sofa', 0.22], ['roof', 0.12], ['bed', 0.09]]);
  return (
    <Frame id={id} label={tr("Les étapes d'un LLM et la prédiction du token suivant", "The stages of an LLM and next-token prediction")}>
      {stages.map((lines, i) => (
        <g key={lines[0]}>
          <Box x={10 + i * 128} y={20} w={112} h={66} c={c} lines={lines} filled={i === 3} />
          {i < 3 && <Arrow d={`M${123 + i * 128} 53 L${137 + i * 128} 53`} c={c} id={id} />}
        </g>
      ))}
      <text x={20} y={128} fill={TXT} fontSize={13} fontWeight={700}>{tr("« Le chat est assis sur le … »", "“The cat is sitting on the …”")}</text>
      {bars.map(([t, p], i) => (
        <g key={t}>
          <text x={110} y={160 + i * 30} textAnchor="end" fill="#E2E8F0" fontSize={12.5}>{t}</text>
          <rect x={120} y={147 + i * 30} width={p * 640} height={18} rx={4} fill={c} opacity={1 - i * 0.18} />
          <text x={128 + p * 640} y={160 + i * 30} fill={TXT} fontSize={12}>{Math.round(p * 100)} %</text>
        </g>
      ))}
      <text x={20} y={288} fill={TXT} fontSize={12}>{tr("Le modèle donne une probabilité à chaque token, puis on en tire un (température, top-p).", "The model gives each token a probability, then one is drawn (temperature, top-p).")}</text>
    </Frame>
  );
}

function Rag({ c }: { c: string }) {
  const id = 'rag';
  const top = tr([['Documents'], ['Chunks', 'morceaux'], ['Embeddings', 'vecteurs'], ['Base', 'vectorielle']], [['Documents'], ['Chunks', 'pieces'], ['Embeddings', 'vectors'], ['Vector', 'database']]);
  const bottom = tr([['Question'], ['Recherche', 'top-k + rerank'], ['LLM', '+ passages'], ['Réponse', 'avec sources']], [['Question'], ['Search', 'top-k + rerank'], ['LLM', '+ passages'], ['Answer', 'with sources']]);
  return (
    <Frame id={id} label={tr('Pipeline RAG : indexation puis requête', 'RAG pipeline: indexing then query')}>
      <text x={12} y={22} fill={TXT} fontSize={12} fontWeight={700}>{tr("1 · INDEXATION (une fois)", "1 · INDEXING (once)")}</text>
      {top.map((l, i) => (
        <g key={l[0]}>
          <Box x={10 + i * 128} y={34} w={108} h={50} c={c} lines={l} />
          {i < 3 && <Arrow d={`M${119 + i * 128} 59 L${137 + i * 128} 59`} c={c} id={id} />}
        </g>
      ))}
      <text x={12} y={168} fill={TXT} fontSize={12} fontWeight={700}>{tr("2 · REQUÊTE (à chaque question)", "2 · QUERY (every question)")}</text>
      {bottom.map((l, i) => (
        <g key={l[0]}>
          <Box x={10 + i * 128} y={180} w={108} h={50} c={c} lines={l} filled={i === 3} />
          {i < 3 && <Arrow d={`M${119 + i * 128} 205 L${137 + i * 128} 205`} c={c} id={id} flow />}
        </g>
      ))}
      <Arrow d="M448 86 Q448 130 200 178" c="#E2E8F0" id={id} />
      <text x={330} y={128} fill={TXT} fontSize={11.5}>{tr("passages les plus proches", "closest passages")}</text>
      <text x={12} y={276} fill={TXT} fontSize={12}>{tr("Le modèle ne répond qu'à partir des passages retrouvés, et les cite.", "The model answers only from the retrieved passages, and cites them.")}</text>
    </Frame>
  );
}

function Agentic({ c }: { c: string }) {
  const id = 'ag';
  const cx = 230;
  const cy = 155;
  const r = 95;
  const nodes = [
    { t: tr('Penser', 'Think'), a: -90 },
    { t: tr('Agir', 'Act'), a: 30 },
    { t: tr('Observer', 'Observe'), a: 150 },
  ].map((n) => ({ ...n, x: cx + r * Math.cos((n.a * Math.PI) / 180), y: cy + r * Math.sin((n.a * Math.PI) / 180) }));
  const tools = tr(['recherche web', 'exécuter du code', 'API / base', 'fichiers'], ['web search', 'run code', 'API / database', 'files']);
  return (
    <Frame id={id} label={tr('Boucle agentique : penser, agir, observer', 'Agentic loop: think, act, observe')}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth={2} className="flow" />
      <circle cx={cx} cy={cy} r={34} fill={c} />
      <text x={cx} y={cy + 5} textAnchor="middle" fill="#0B1020" fontWeight={700} fontSize={14}>LLM</text>
      {nodes.map((n) => (
        <g key={n.t}>
          <rect x={n.x - 46} y={n.y - 17} width={92} height={34} rx={17} fill="#0F172A" stroke={c} strokeWidth={2} />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#E2E8F0" fontWeight={700} fontSize={13}>{n.t}</text>
        </g>
      ))}
      <Arrow d="M20 60 L176 60" c="#E2E8F0" id={id} />
      <text x={20} y={50} fill={TXT} fontSize={12}>{tr("tâche", "task")}</text>
      <Arrow d="M276 60 L400 30" c="#E2E8F0" id={id} />
      <text x={405} y={28} fill={TXT} fontSize={12}>{tr("réponse finale", "final answer")}</text>
      {tools.map((t, i) => (
        <g key={t}>
          <line x1={nodes[1].x + 46} y1={nodes[1].y} x2={392} y2={130 + i * 38} stroke={DIM} />
          <rect x={392} y={116 + i * 38} width={118} height={28} rx={8} fill="#0F172A" stroke={DIM} />
          <text x={451} y={134 + i * 38} textAnchor="middle" fill={TXT} fontSize={11.5}>{t}</text>
        </g>
      ))}
      <text x={20} y={288} fill={TXT} fontSize={12}>{tr("Le modèle choisit l'action, le code l'exécute, le résultat revient dans le contexte.", "The model picks the action, the code runs it, the result goes back into the context.")}</text>
    </Frame>
  );
}

function Harness({ c }: { c: string }) {
  const rings = [
    { r: 130, t: 'Hooks · sandbox · subagents', o: 0.12 },
    { r: 98, t: tr('Contexte · mémoire · compaction', 'Context · memory · compaction'), o: 0.2 },
    { r: 66, t: tr('Outils · permissions', 'Tools · permissions'), o: 0.32 },
  ];
  const cx = 160;
  const cy = 150;
  return (
    <Frame id="hn" label={tr("Les couches d'un harness autour du modèle", "The layers of a harness around the model")}>
      {rings.map((g) => (
        <g key={g.t}>
          <circle cx={cx} cy={cy} r={g.r} fill={c} fillOpacity={g.o} stroke={c} strokeOpacity={0.7} />
          <text x={cx} y={cy - g.r + 18} textAnchor="middle" fill="#E2E8F0" fontSize={11.5} fontWeight={600}>{g.t}</text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r={34} fill={c} />
      <text x={cx} y={cy + 5} textAnchor="middle" fill="#0B1020" fontWeight={700} fontSize={13}>{tr("Modèle", "Model")}</text>
      <path d="M160 150 m-80 0 a80 80 0 1 0 160 0" fill="none" stroke="#E2E8F0" strokeWidth={1.5} strokeDasharray="5 6" className="flow" />
      <text x={330} y={60} fill={c} fontSize={14} fontWeight={700}>{tr("Le modèle décide", "The model decides")}</text>
      <text x={330} y={80} fill={TXT} fontSize={12}>{tr("quelle action faire ensuite.", "which action to take next.")}</text>
      <text x={330} y={120} fill={c} fontSize={14} fontWeight={700}>{tr("Le harness exécute", "The harness executes")}</text>
      <text x={330} y={140} fill={TXT} fontSize={12}>{tr("tourne la boucle, lance les outils,", "runs the loop, calls the tools,")}</text>
      <text x={330} y={156} fill={TXT} fontSize={12}>{tr("gère le contexte et l'état.", "manages context and state.")}</text>
      <text x={330} y={196} fill={c} fontSize={14} fontWeight={700}>{tr("…et il contrôle", "…and it controls")}</text>
      <text x={330} y={216} fill={TXT} fontSize={12}>permissions, hooks, sandbox.</text>
      <text x={330} y={262} fill={TXT} fontSize={12}>{tr("Ex. : Claude Code, Agent SDK", "E.g. Claude Code, Agent SDK")}</text>
    </Frame>
  );
}

function Mlops({ c }: { c: string }) {
  const steps = tr(['Données', 'Entraîner', 'Évaluer', 'Déployer', 'Surveiller', 'Dérive ?'], ['Data', 'Train', 'Evaluate', 'Deploy', 'Monitor', 'Drift?']);
  const cx = 260;
  const cy = 150;
  const r = 110;
  return (
    <Frame id="mo" label={tr('Le cycle MLOps', 'The MLOps cycle')}>
      <ellipse cx={cx} cy={cy} rx={r + 60} ry={r} fill="none" stroke={c} strokeWidth={2} className="flow" />
      {steps.map((t, i) => {
        const a = (-90 + i * 60) * (Math.PI / 180);
        const x = cx + (r + 60) * Math.cos(a);
        const y = cy + r * Math.sin(a);
        return (
          <g key={t}>
            <rect x={x - 52} y={y - 17} width={104} height={34} rx={17} fill={i === 5 ? c : '#0F172A'} stroke={c} strokeWidth={2} />
            <text x={x} y={y + 5} textAnchor="middle" fill={i === 5 ? '#0B1020' : '#E2E8F0'} fontWeight={700} fontSize={13}>{t}</text>
          </g>
        );
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#E2E8F0" fontSize={13} fontWeight={700}>{tr("En production,", "In production,")}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill={TXT} fontSize={12}>{tr("le travail ne s'arrête jamais", "the work never stops")}</text>
    </Frame>
  );
}

const DIAGRAMS: Record<string, (p: { c: string }) => ReactNode> = {
  fondations: Fondations,
  ml: MachineLearning,
  dl: DeepLearning,
  transformers: Transformers,
  llm: Llm,
  rag: Rag,
  agentic: Agentic,
  harness: Harness,
  mlops: Mlops,
};

export function ChapterDiagram({ id, color }: { id: string; color: string }) {
  const D = DIAGRAMS[id];
  return D ? <D c={color} /> : null;
}
