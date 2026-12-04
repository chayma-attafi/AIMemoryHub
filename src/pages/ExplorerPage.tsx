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
          <h1>Explorer l'IA</h1>
          <p className="muted">Clique sur un chapitre pour son résumé ; survole un point pour la définition d'un concept.</p>
        </div>
        <div className="row wrap">
          <div className="global-level">
            <span className="small strong">Mon niveau partout</span>
            <LevelPicker
              label="Mon niveau pour tous les chapitres"
              value={globalLevel ?? uniform ?? 'Débutant'}
              onChange={(l) => {
                setGlobalLevel(l);
                setAllLevels(l);
              }}
            />
          </div>
          <Link to="/entretien" className="btn btn-primary">
            {due > 0 ? `Réviser · ${due}` : 'Réviser'}
          </Link>
        </div>
      </header>

      <div className="space" ref={spaceRef}>
        <KnowledgeGraph selected={open} onSelect={select} />
        <button className="space-full btn" onClick={toggleFull} aria-pressed={full}>
          {full ? '✕ Quitter le plein écran' : '⛶ Plein écran'}
        </button>
        <div className="space-legend" aria-hidden="true">
          <span><i className="lg" /> à découvrir</span>
          <span><i className="lg lg-cours" /> en cours</span>
          <span><i className="lg lg-revoir" /> à revoir</span>
          <span><i className="lg lg-ok" /> maîtrisé</span>
          <span><i className="lg lg-later" /> au-dessus de ton niveau</span>
        </div>
      </div>

      <section>
        <h2 className="section-title">Les 9 chapitres en une phrase</h2>
        <div className="chapter-grid">
          {CHAPTERS.map((c) => {
            const m = moduleById(c.id)!;
            const done = m.concepts.filter((x) => conceptStatus(x.slug) === 'maitrise').length;
            return (
              <button key={c.id} onClick={() => setOpen(c.id)} className="chapter-card" style={{ ['--c' as string]: c.color }}>
                <div className="row between">
                  <span className="chapter-num">{m.num}</span>
                  <span className="muted small">
                    {chapterLevel(c.id)} · {done}/{m.concepts.length}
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
        <button className="popup-close" onClick={onClose} aria-label="Fermer">
          ×
        </button>
        <div className="popup-grid">
          <div className="popup-text">
            <div className="popup-eyebrow">Chapitre {mod.num}</div>
            <h2 id="popup-title">{mod.name}</h2>
            <p className="popup-one">{ch.oneLiner}</p>
            <div>
              <div className="small strong popup-label">Mon niveau dans ce chapitre</div>
              <LevelPicker label={`Mon niveau en ${mod.name}`} value={level} onChange={(l) => setChapterLevel(id, l)} />
            </div>
          </div>
          <div className="popup-diagram">
            <ChapterDiagram id={id} color={ch.light} />
          </div>
        </div>

        <MemoChain id={id} compact />

        <div className="idea-pills">
          {content.keyIdeas.map((k, i) => (
            <span key={k.t} className="idea-pill" title={k.d}>
              <b>{i + 1}</b>
              {k.t}
            </span>
          ))}
        </div>

        <div className="popup-foot">
          <span className="muted small">
            {forLevel.length} concepts pour ton niveau · {done}/{mod.concepts.length} maîtrisés
          </span>
          <div className="row wrap">
            <Link to="/entretien" className="btn">
              Réviser
            </Link>
            <Link to={`/chapitre/${id}`} className="btn btn-chapter">
              Ouvrir le chapitre →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
