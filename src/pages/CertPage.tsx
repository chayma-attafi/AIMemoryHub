import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { certById } from '../data/certifications';
import { ProgressBar } from '../components/ui';
import { useProgress } from '../lib/progress';
import { tr } from '../lib/lang';

export function CertPage() {
  const { id = '' } = useParams();
  const cert = certById(id);
  const { state, toggleLesson, setLessonNotes } = useProgress();
  const [openNotes, setOpenNotes] = useState<string | null>(null);

  if (!cert) {
    return (
      <div className="page">
        <h1>{tr('Certification introuvable', 'Certification not found')}</h1>
        <Link to="/entretien?vue=certifications">{tr('Retour', 'Back')}</Link>
      </div>
    );
  }

  const lessons = cert.domains.flatMap((d) => d.lessons);
  const done = lessons.filter((l) => state.lessons[l.id]?.done).length;
  // Prochaine leçon : la première non terminée, dans l'ordre du programme.
  const nextLesson = lessons.find((l) => !state.lessons[l.id]?.done);

  return (
    <div className="page">
      <div className="muted small">
        <Link to="/entretien?vue=certifications">{tr('Réviser · Certifications', 'Review · Certifications')}</Link> › {cert.code}
      </div>
      <header className="page-header">
        <div>
          <span className="module-num">{cert.code}</span>
          <h1>{cert.name}</h1>
          <p className="muted">{cert.audience}</p>
        </div>
        {nextLesson && (
          <a href={nextLesson.url} target="_blank" rel="noreferrer" className="btn btn-primary">
            {tr('Continuer :', 'Continue:')} {nextLesson.num} ↗
          </a>
        )}
      </header>

      <section className="card">
        <div className="facts">
          {cert.facts.map((f) => (
            <div key={f.label}>
              <div className="muted small">{f.label}</div>
              <div className="strong">{f.value}</div>
            </div>
          ))}
          <div>
            <div className="muted small">{tr('Ma progression', 'My progress')}</div>
            <div className="strong">
              {done} / {lessons.length} {tr('leçons', 'lessons')}
            </div>
          </div>
        </div>
        <ProgressBar value={done / lessons.length} label={`${tr('Progression', 'Progress')} ${cert.code}`} />
      </section>

      {cert.domains.map((d) => {
        const dDone = d.lessons.filter((l) => state.lessons[l.id]?.done).length;
        return (
          <section key={d.num} className="card">
            <div className="card-head">
              <div>
                <h2>
                  {d.num} · {d.title}
                </h2>
                <p className="muted small">
                  {d.weight}{tr(" % de l'examen", '% of the exam')} · {dDone} / {d.lessons.length} {tr('leçons', 'lessons')}
                </p>
              </div>
              <a href={d.url} target="_blank" rel="noreferrer" className="btn">
                {tr('Domaine ↗', 'Domain ↗')}
              </a>
            </div>
            <ProgressBar value={dDone / d.lessons.length} label={`${tr('Progression', 'Progress')} ${d.num}`} />
            <ul className="lessons">
              {d.lessons.map((l) => {
                const ls = state.lessons[l.id];
                const notesOpen = openNotes === l.id;
                return (
                  <li key={l.id} className="lesson">
                    <div className="lesson-row">
                      <input
                        type="checkbox"
                        id={`l-${l.id}`}
                        className="check"
                        checked={!!ls?.done}
                        onChange={() => toggleLesson(l.id)}
                        aria-label={`${tr('Leçon', 'Lesson')} ${l.num} ${tr('terminée', 'done')}`}
                      />
                      <span className="lesson-num">{l.num}</span>
                      <a href={l.url} target="_blank" rel="noreferrer" className={`grow lesson-title ${ls?.done ? 'done' : ''}`}>
                        {l.title} ↗
                      </a>
                      <button className="btn btn-ghost" aria-expanded={notesOpen} onClick={() => setOpenNotes(notesOpen ? null : l.id)}>
                        {ls?.notes ? tr('Mes notes •', 'My notes •') : 'Notes'}
                      </button>
                    </div>
                    {notesOpen && (
                      <textarea
                        className="textarea"
                        rows={5}
                        aria-label={`${tr('Notes pour la leçon', 'Notes for lesson')} ${l.num}`}
                        placeholder={tr("Points clés, pièges d'examen, ce que je dois retenir…", 'Key points, exam traps, what I need to remember…')}
                        value={ls?.notes ?? ''}
                        onChange={(e) => setLessonNotes(l.id, e.target.value)}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
