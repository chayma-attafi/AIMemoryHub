import { Link } from 'react-router-dom';
import { CERTIFICATIONS, OTHER_CERTS } from '../data/certifications';
import { ProgressBar } from '../components/ui';
import { useProgress } from '../lib/progress';

export function CertsPage() {
  const { state } = useProgress();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Certifications Claude</h1>
          <p className="muted">
            Suis ta progression leçon par leçon et garde tes notes ici. Les leçons s'ouvrent sur aicertguides.com, un site
            communautaire indépendant (non affilié à Anthropic).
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
                  {c.domains.length} domaines · {lessons.length} leçons
                </span>
                <span className="small strong">{Math.round((done / lessons.length) * 100)} %</span>
              </div>
              <ProgressBar value={done / lessons.length} label={`Progression ${c.code}`} />
            </Link>
          );
        })}
      </div>

      <section className="card">
        <h2>Autres certifications et cours officiels</h2>
        {OTHER_CERTS.map((c) => (
          <a key={c.code} href={c.url} target="_blank" rel="noreferrer" className="list-row">
            <div>
              <div className="strong">
                {c.code} · {c.name}
              </div>
              <div className="muted small">Programme pas encore importé dans la plateforme</div>
            </div>
            <span className="muted small">Ouvrir ↗</span>
          </a>
        ))}
        <a href="https://anthropic.skilljar.com/" target="_blank" rel="noreferrer" className="list-row">
          <div>
            <div className="strong">Anthropic Academy (officiel)</div>
            <div className="muted small">Cours gratuits d'Anthropic : API Claude, MCP, Claude Code, agents</div>
          </div>
          <span className="muted small">Ouvrir ↗</span>
        </a>
      </section>

      <p className="muted small">
        Les informations d'examen (questions, durée, prix, score) viennent d'aicertguides.com : vérifie-les sur le guide officiel
        d'Anthropic avant de t'inscrire.
      </p>
    </div>
  );
}
