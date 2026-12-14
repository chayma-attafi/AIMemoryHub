import { Link } from 'react-router-dom';
import { CERTIFICATIONS, OTHER_CERTS } from '../data/certifications';
import { ProgressBar } from '../components/ui';
import { useProgress } from '../lib/progress';
import { tr } from '../lib/lang';

export function CertsPage() {
  const { state } = useProgress();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{tr('Certifications Claude', 'Claude certifications')}</h1>
          <p className="muted">
            {tr("Suis ta progression leçon par leçon et garde tes notes ici. Les leçons s'ouvrent sur aicertguides.com, un site communautaire indépendant (non affilié à Anthropic).", 'Track your progress lesson by lesson and keep your notes here. Lessons open on aicertguides.com, an independent community site (not affiliated with Anthropic).')}
          </p>
        </div>
      </header>

      <div className="two-col">
        {CERTIFICATIONS.map((c) => {
          const lessons = c.domains.flatMap((d) => d.lessons);
          const done = lessons.filter((l) => state.lessons[l.id]?.done).length;
          return (
            <Link key={c.id} to={`/certifications/${c.id}`} className="card cert-card">
              <span className="module-num">{c.code}</span>
              <h2>{c.name}</h2>
              <p className="muted small">{c.audience}</p>
              <div className="facts">
                {c.facts.map((f) => (
                  <div key={f.label}>
                    <div className="muted small">{f.label}</div>
                    <div className="strong">{f.value}</div>
                  </div>
                ))}
              </div>
              <div className="row between">
                <span className="small">
                  {c.domains.length} {tr('domaines', 'domains')} · {lessons.length} {tr('leçons', 'lessons')}
                </span>
                <span className="small strong">{Math.round((done / lessons.length) * 100)}{tr(' %', '%')}</span>
              </div>
              <ProgressBar value={done / lessons.length} label={`${tr('Progression', 'Progress')} ${c.code}`} />
            </Link>
          );
        })}
      </div>

      <section className="card">
        <h2>{tr('Autres certifications et cours officiels', 'Other certifications and official courses')}</h2>
        {OTHER_CERTS.map((c) => (
          <a key={c.code} href={c.url} target="_blank" rel="noreferrer" className="list-row">
            <div>
              <div className="strong">
                {c.code} · {c.name}
              </div>
              <div className="muted small">{tr('Programme pas encore importé dans la plateforme', 'Syllabus not yet imported into the app')}</div>
            </div>
            <span className="muted small">{tr('Ouvrir ↗', 'Open ↗')}</span>
          </a>
        ))}
        <a href="https://anthropic.skilljar.com/" target="_blank" rel="noreferrer" className="list-row">
          <div>
            <div className="strong">Anthropic Academy {tr('(officiel)', '(official)')}</div>
            <div className="muted small">{tr("Cours gratuits d'Anthropic : API Claude, MCP, Claude Code, agents", 'Free Anthropic courses: Claude API, MCP, Claude Code, agents')}</div>
          </div>
          <span className="muted small">{tr('Ouvrir ↗', 'Open ↗')}</span>
        </a>
      </section>

      <p className="muted small">
        {tr("Les informations d'examen (questions, durée, prix, score) viennent d'aicertguides.com : vérifie-les sur le guide officiel d'Anthropic avant de t'inscrire.", 'Exam details (questions, duration, price, score) come from aicertguides.com: check them against Anthropic’s official guide before you register.')}
      </p>
    </div>
  );
}
