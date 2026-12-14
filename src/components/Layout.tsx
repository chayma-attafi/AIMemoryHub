import { NavLink, Outlet } from 'react-router-dom';
import { useProgress } from '../lib/progress';
import { ALL_CARDS } from '../lib/selectors';
import { isDue } from '../lib/srs';
import { LANG, setLang, tr } from '../lib/lang';

export function Layout() {
  const { state } = useProgress();
  const due = ALL_CARDS.filter((c) => isDue(state.cards[c.id])).length;

  const links = [
    { to: '/', label: 'Explorer', end: true },
    { to: '/entretien', label: tr('Réviser', 'Review'), badge: due },
    { to: '/bibliotheque', label: tr('Bibliothèque', 'Library') },
  ];

  return (
    <div className="shell">
      <nav className="sidebar sidebar-light" aria-label={tr('Navigation principale', 'Main navigation')}>
        <NavLink to="/" className="brand">
          <span className="brand-logo" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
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
          <div className="streak-label">{tr('Série de révision', 'Review streak')}</div>
          <div className="streak-count">
            {state.streak.count} {tr('jour', 'day')}{(LANG === 'fr' ? state.streak.count > 1 : state.streak.count !== 1) ? 's' : ''}
          </div>
          <NavLink to="/donnees" className="streak-link">
            {tr('Sauvegarder mes données', 'Back up my data')}
          </NavLink>
        </div>

        <div className="lang-switch" role="group" aria-label={tr('Langue', 'Language')}>
          {(['en', 'fr'] as const).map((l) => (
            <button key={l} className={LANG === l ? 'on' : ''} aria-pressed={LANG === l} onClick={() => LANG !== l && setLang(l)}>
              {l === 'en' ? 'English' : 'Français'}
            </button>
          ))}
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}