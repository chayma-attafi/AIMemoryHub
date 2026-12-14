import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CHAPTER_LINKS, CHAPTERS, chapterById } from '../data/chapters';
import { CONCEPTS } from '../data/concepts';
import { MODULES } from '../data/modules';
import { conceptLevel, fitsLevel } from '../lib/levels';
import { STATUS_LABEL, useProgress, type ConceptStatus } from '../lib/progress';
import { tr } from '../lib/lang';

const W = 1400;
const H = 820;
const RX = 108;
const RY = 82;
/** Marges autour du graphe pour que les noms aux extrémités restent lisibles. */
const PX = 75;
const PY = 20;
const VW = W + 2 * PX;
const VH = H + 2 * PY;

interface Dot {
  slug: string;
  title: string;
  def: string;
  module: string;
  x: number;
  y: number;
  angle: number;
}

/** Position de chaque concept sur l'orbite de son chapitre. */
const DOTS: Dot[] = MODULES.flatMap((m) => {
  const ch = chapterById(m.id)!;
  return m.concepts.map((c, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / m.concepts.length;
    return { slug: c.slug, title: c.title, def: c.def, module: m.id, angle, x: ch.x + RX * Math.cos(angle), y: ch.y + RY * Math.sin(angle) };
  });
});
const dotBySlug = new Map(DOTS.map((d) => [d.slug, d]));

function curve(x1: number, y1: number, x2: number, y2: number, bend = 0.18) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1} Q${mx - (y2 - y1) * bend} ${my + (x2 - x1) * bend} ${x2} ${y2}`;
}

function dotStyle(status: ConceptStatus, color: string) {
  switch (status) {
    case 'maitrise':
      return { fill: color, stroke: color };
    case 'en-cours':
      return { fill: '#FFFFFF', stroke: '#D97706' };
    case 'a-revoir':
      return { fill: '#FFFFFF', stroke: '#E11D48' };
    default:
      return { fill: '#FFFFFF', stroke: color };
  }
}

const shortTitle = (t: string) => t.split(/[:(]/)[0].trim();

interface Props {
  selected: string | null;
  onSelect: (id: string) => void;
}

export function KnowledgeGraph({ selected, onSelect }: Props) {
  const { conceptStatus, chapterLevel } = useProgress();
  const navigate = useNavigate();
  const [hoverChapter, setHoverChapter] = useState<string | null>(null);
  const [hoverDot, setHoverDot] = useState<Dot | null>(null);
  const active = hoverChapter ?? selected;
  const activeColor = active ? chapterById(active)!.color : '#000';

  // Liens vers les concepts d'autres chapitres (prérequis / suite) du chapitre actif.
  const crossLinks = useMemo(
    () =>
      CONCEPTS.filter((c) => c.module === active).flatMap((c) =>
        [...c.prerequisites, ...c.next]
          .map((t) => [dotBySlug.get(c.slug), dotBySlug.get(t)] as const)
          .filter(([a, b]) => a && b && a.module !== b.module),
      ),
    [active],
  );

  const tipColor = hoverDot ? chapterById(hoverDot.module)!.color : '';

  return (
    <div className="kg-wrap" onMouseLeave={() => { setHoverChapter(null); setHoverDot(null); }}>
      <svg viewBox={`${-PX} ${-PY} ${VW} ${VH}`} className="kg" role="group" aria-label="Carte des chapitres de l'IA">
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#CBD5E1" />
          </pattern>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        <rect x={-PX} y={-PY} width={VW} height={VH} fill="url(#grid)" />

        {CHAPTER_LINKS.map(([a, b]) => {
          const A = chapterById(a)!;
          const B = chapterById(b)!;
          const d = curve(A.x, A.y, B.x, B.y);
          const lit = a === active || b === active;
          return (
            <g key={`${a}-${b}`}>
              <path d={d} fill="none" stroke="#E2E8F0" strokeWidth={lit ? 5 : 4} />
              <path d={d} fill="none" stroke={A.color} strokeWidth={lit ? 3 : 2} opacity={lit ? 0.9 : 0.35} className="flow" />
            </g>
          );
        })}

        {crossLinks.map(([a, b], i) => (
          <path key={i} d={curve(a!.x, a!.y, b!.x, b!.y, 0.25)} fill="none" stroke={activeColor} strokeWidth={1.5} strokeDasharray="3 5" opacity={0.7} />
        ))}

        {CHAPTERS.map((ch) => {
          const m = MODULES.find((x) => x.id === ch.id)!;
          const isActive = ch.id === active;
          const isSel = ch.id === selected;
          const level = chapterLevel(ch.id);
          const mastered = m.concepts.filter((c) => conceptStatus(c.slug) === 'maitrise').length;
          const w = 50 + ch.short.length * 8.8;
          return (
            <g key={ch.id} opacity={!active || isActive ? 1 : 0.45} className="kg-chapter">
              {isActive && <circle cx={ch.x} cy={ch.y} r={80} fill={ch.light} opacity={0.35} filter="url(#glow)" />}
              <ellipse cx={ch.x} cy={ch.y} rx={RX} ry={RY} fill="none" stroke={ch.color} strokeOpacity={isActive ? 0.5 : 0.25} strokeDasharray="2 6" />

              {DOTS.filter((d) => d.module === ch.id).map((d) => {
                const st = dotStyle(conceptStatus(d.slug), ch.color);
                const later = !fitsLevel(conceptLevel(d.slug), level);
                const cos = Math.cos(d.angle);
                return (
                  <g
                    key={d.slug}
                    className="kg-dot"
                    tabIndex={0}
                    role="link"
                    aria-label={`${d.title} : ${d.def}`}
                    opacity={later ? 0.4 : 1}
                    onMouseEnter={() => { setHoverChapter(ch.id); setHoverDot(d); }}
                    onMouseLeave={() => setHoverDot(null)}
                    onFocus={() => setHoverDot(d)}
                    onBlur={() => setHoverDot(null)}
                    onClick={() => navigate(`/concept/${d.slug}`)}
                    onKeyDown={(e) => e.key === 'Enter' && navigate(`/concept/${d.slug}`)}
                  >
                    <circle cx={d.x} cy={d.y} r={14} fill="transparent" />
                    <circle cx={d.x} cy={d.y} r={later ? 5.5 : isActive ? 8 : 6.5} fill={st.fill} stroke={st.stroke} strokeWidth={2.5} strokeDasharray={later ? '2 2' : undefined} />
                    {isActive && (
                      <text
                        x={d.x + Math.cos(d.angle) * 15}
                        y={d.y + Math.sin(d.angle) * 15 + 4}
                        textAnchor={cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'}
                        className="kg-label"
                      >
                        {shortTitle(d.title)}
                      </text>
                    )}
                  </g>
                );
              })}

              <g
                className="kg-pill"
                tabIndex={0}
                role="button"
                aria-label={`${tr('Chapitre', 'Chapter')} ${m.num}: ${m.name}. ${tr('Ouvrir le résumé', 'Open summary')}`}
                onMouseEnter={() => setHoverChapter(ch.id)}
                onClick={() => onSelect(ch.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(ch.id))}
              >
                <rect x={ch.x - w / 2} y={ch.y - 24} width={w} height={48} rx={24} fill={isSel || isActive ? ch.color : '#FFFFFF'} stroke={ch.color} strokeWidth={2} className="kg-pill-bg" />
                <text x={ch.x - w / 2 + 18} y={ch.y + 3}>
                  <tspan fill={isSel || isActive ? '#FFFFFF' : ch.color} fontSize={12} fontWeight={700} opacity={0.9}>
                    {m.num}
                  </tspan>
                  <tspan dx={8} fill={isSel || isActive ? '#FFFFFF' : '#0F172A'} fontSize={15} fontWeight={700} fontFamily="Space Grotesk, sans-serif">
                    {ch.short}
                  </tspan>
                </text>
                <rect x={ch.x - w / 2 + 18} y={ch.y + 12} width={w - 36} height={3} rx={1.5} fill={isSel || isActive ? '#FFFFFF' : '#E2E8F0'} opacity={0.45} />
                <rect x={ch.x - w / 2 + 18} y={ch.y + 12} width={((w - 36) * mastered) / m.concepts.length} height={3} rx={1.5} fill={isSel || isActive ? '#FFFFFF' : ch.color} />
              </g>
            </g>
          );
        })}
      </svg>

      {hoverDot && (
        <div
          className={`kg-tip ${hoverDot.x > W * 0.62 ? 'left' : hoverDot.x < W * 0.38 ? 'right' : ''} ${hoverDot.y < H * 0.3 ? 'below' : ''}`}
          style={{ left: `${((hoverDot.x + PX) / VW) * 100}%`, top: `${((hoverDot.y + PY) / VH) * 100}%`, ['--c' as string]: tipColor }}
          role="tooltip"
        >
          <div className="kg-tip-head">
            <span>{hoverDot.title}</span>
            <span className="kg-tip-level">{conceptLevel(hoverDot.slug)}</span>
          </div>
          <p>{hoverDot.def}</p>
          <div className="kg-tip-foot">
            {STATUS_LABEL[conceptStatus(hoverDot.slug)]} · cliquer pour ouvrir
          </div>
        </div>
      )}
    </div>
  );
}
