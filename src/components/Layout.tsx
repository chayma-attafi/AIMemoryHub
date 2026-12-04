import { NavLink, Outlet } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { ALL_CARDS } from '../lib/selectors';
import { isDue } from '../lib/srs';

export function Layout() {
  const { state } = useProgress();
  const due = ALL_CARDS.filter((c) => isDue(state.cards[c.id])).length;

  const links = [
    { to: '/', label: 'Explorer', end: true },
    { to: '/entretien', label: 'Réviser', badge: due },
    { to: '/bibliotheque', label: 'Bibliothèque' },
    { to: '/certifications', label: 'Certifications Claude' },
  ];

  return (
    <div className="shell">
      <nav className="sidebar" aria-label="Navigation principale">
        <NavLink to="/" className="brand">
          <span className="brand-logo" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <circle cx="5" cy="12" r="2.5" />
              <circle cx="19" cy="5" r="2.5" />
              <circle cx="19" cy="19" r="2.5" />
              <path d="M7.3 11 16.7 6M7.3 13l9.4 5" />
            </svg>
          </span>
          AI Memory Hub
        </NavLink>

        <div className="nav-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {l.label}
              {!!l.badge && <span className="badge">{l.badge}</span>}
            </NavLink>
          ))}
        </div>

        <div className="streak">
          <div className="muted-dark">Série de révision</div>
          <div className="streak-count">
            {state.streak.count} jour{state.streak.count > 1 ? 's' : ''}
          </div>
          <NavLink to="/donnees" className="streak-link">
            Sauvegarder mes données
          </NavLink>
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
