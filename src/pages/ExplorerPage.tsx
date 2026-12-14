import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAPTERS, chapterById } from '../data/chapters';
import { chapterContent } from '../data/chapterLevels';
import { moduleById } from '../data/modules';
import type { Level } from '../data/types';
import { ChapterDiagram } from '../components/Diagrams';
import { KnowledgeGraph } from '../components/KnowledgeGraph';
import { MemoChain } from '../components/MemoChain';
import { LevelPicker } from '../components/ui';
import { conceptLevel, fitsLevel } from '../lib/levels';
import { useProgress } from '../lib/progress';
import { ALL_CARDS } from '../lib/selectors';
import { isDue } from '../lib/srs';
import { levelName, tr } from '../lib/lang';

export function ExplorerPage() {
  const { state, conceptStatus, chapterLevel, setAllLevels } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [globalLevel, setGlobalLevel] = useState<Level | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const spaceRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const onChange = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : spaceRef.current?.requestFullscreen());
  // Le résumé s'ouvre en popup hors du graphe : on quitte le plein écran d'abord.
  const select = (id: string) => {
    if (document.fullscreenElement) void document.exitFullscreen();
    setOpen(id);
  };

  const due = ALL_CARDS.filter((c) => isDue(state.cards[c.id]) && fitsLevel(c.level, chapterLevel(c.module))).length;
  const levels = CHAPTERS.map((c) => chapterLevel(c.id));
  const uniform = levels.every((l) => l === levels[0]) ? levels[0] : null;

  return (
    <div className="explorer">
      <header className="explorer-head">
        <div>
          <h1>{tr("L'IA en une carte", 'AI at a glance')}</h1>
          <p className="muted">{tr('Clique sur un chapitre pour le revoir ; survole un point pour sa définition.', 'Click a chapter to review it; hover a dot for its definition.')}</p>
        </div>
        <div className="row wrap">
          <div className="global-level">
            <span className="small strong">{tr('Niveau', 'Level')}</span>
            <LevelPicker
              label={tr('Mon niveau pour tous les chapitres', 'My level for every chapter')}
              value={globalLevel ?? uniform ?? 'Beginner'}
              onChange={(l) => {
                setGlobalLevel(l);
                setAllLevels(l);
              }}
            />
          </div>
          <Link to="/entretien" className="btn btn-primary">
            {due > 0 ? `${tr('Réviser', 'Review')} · ${due}` : tr('Réviser', 'Review')}
          </Link>
        </div>
      </header>

      <div className="space" ref={spaceRef}>
        <KnowledgeGraph selected={open} onSelect={select} />
        <button className="space-full btn" onClick={toggleFull} aria-pressed={full}>
          {full ? tr('✕ Quitter le plein écran', '✕ Exit full screen') : tr('⛶ Plein écran', '⛶ Full screen')}
        </button>
        <div className="space-legend" aria-hidden="true">
          <span><i className="lg" /> {tr('à découvrir', 'to discover')}</span>
          <span><i className="lg lg-cours" /> {tr('en cours', 'in progress')}</span>
          <span><i className="lg lg-revoir" /> {tr('à revoir', 'to review')}</span>
          <span><i className="lg lg-ok" /> {tr('maîtrisé', 'mastered')}</span>
          <span><i className="lg lg-later" /> {tr('au-dessus de ton niveau', 'above your level')}</span>
        </div>
      </div>

      <section>
        <h2 className="section-title">{tr('Les 9 chapitres en une phrase', 'The 9 chapters in one sentence')}</h2>
        <div className="chapter-grid">
          {CHAPTERS.map((c) => {
            const m = moduleById(c.id)!;
            const done = m.concepts.filter((x) => conceptStatus(x.slug) === 'maitrise').length;
            return (
              <button key={c.id} onClick={() => setOpen(c.id)} className="chapter-card" style={{ ['--c' as string]: c.color }}>
                <div className="row between">
                  <span className="chapter-num">{m.num}</span>
                  <span className="muted small">
                    {levelName(chapterLevel(c.id))} · {done}/{m.concepts.length}
                  </span>
                </div>
                <div className="chapter-name">{m.name}</div>
                <p>{c.oneLiner}</p>
              </button>
            );
          })}
        </div>
      </section>

      {open && <ChapterPopup id={open} onClose={close} />}
    </div>
  );
}

function ChapterPopup({ id, onClose }: { id: string; onClose: () => void }) {
  const { chapterLevel, setChapterLevel, conceptStatus } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const ch = chapterById(id)!;
  const mod = moduleById(id)!;
  const level = chapterLevel(id);
  const content = chapterContent(id, level);
  const forLevel = mod.concepts.filter((c) => fitsLevel(conceptLevel(c.slug), level));
  const done = mod.concepts.filter((c) => conceptStatus(c.slug) === 'maitrise').length;

  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" tabIndex={-1} ref={ref} style={{ ['--c' as string]: ch.color, ['--cl' as string]: ch.light }}>
        <button className="popup-close" onClick={onClose} aria-label={tr('Fermer', 'Close')}>
          ×
        </button>
        <div className="popup-grid">
          <div className="popup-text">
            <div className="popup-eyebrow">{tr('Chapitre', 'Chapter')} {mod.num}</div>
            <h2 id="popup-title">{mod.name}</h2>
            <p className="popup-one">{ch.oneLiner}</p>
            <div>
              <div className="small strong popup-label">{tr('Mon niveau dans ce chapitre', 'My level in this chapter')}</div>
              <LevelPicker label={`${tr('Mon niveau en', 'My level in')} ${mod.name}`} value={level} onChange={(l) => setChapterLevel(id, l)} />
            </div>
          </div>
          <div className="popup-diagram">
            <ChapterDiagram id={id} color={ch.light} />
          </div>
        </div>

        <MemoChain id={id} compact />

        <ol className="ideas-list">
          {content.keyIdeas.map((k) => (
            <li key={k.t}>
              <b>{k.t}</b>
              <span>{k.d}</span>
            </li>
          ))}
        </ol>

        <div className="popup-foot">
          <span className="muted small">
            {forLevel.length} {tr('concepts pour ton niveau', 'concepts for your level')} · {done}/{mod.concepts.length} {tr('maîtrisés', 'mastered')}
          </span>
          <div className="row wrap">
            <Link to="/entretien" className="btn">
              {tr('Réviser', 'Review')}
            </Link>
            <Link to={`/chapitre/${id}`} className="btn btn-chapter">
              {tr('Ouvrir le chapitre →', 'Open chapter →')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
