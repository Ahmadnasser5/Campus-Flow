import { useEffect, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { Loading, ErrorState } from './States.jsx';
import Icon, { Logo } from './Icons.jsx';

const links = [
  ['/', 'Dashboard', 'dashboard'],
  ['/courses', 'Courses', 'courses'],
  ['/tasks', 'Tasks', 'tasks'],
  ['/profile', 'Profile', 'user'],
];

const titleFor = (p) =>
  p === '/' ? 'Dashboard'
  : p === '/courses' ? 'Courses'
  : p.startsWith('/courses/') ? 'Course details'
  : p === '/tasks' ? 'Tasks'
  : p.startsWith('/tasks/') ? 'Task details'
  : p === '/profile' ? 'Profile & settings'
  : 'Page not found';

export default function Layout() {
  const { loading, error, reload, notice, setNotice, profile } = useApp();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(t);
  }, [notice, setNotice]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const initials = (profile?.name || 'U').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="shell">
      <aside id="sidebar" className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <div className="brand">
          <Logo />
          <span>Campus Flow</span>
          <button className="icon-btn mobile-only" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" /></button>
        </div>
        <nav>
          {links.map(([to, label, icon]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name={icon} />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {open && <button className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="sidebar">
            <Icon name="menu" />
          </button>
          <h1 className="page-title">{titleFor(pathname)}</h1>
          {profile && (
            <Link to="/profile" className="user-chip" aria-label="Open profile">
              <span className="avatar">{initials}</span>
              <span className="user-name">{profile.name}</span>
            </Link>
          )}
        </header>
        <main className="content">
          {notice && (
            <div className={`toast ${notice.type}`} role={notice.type === 'error' ? 'alert' : 'status'}>
              <span>{notice.text}</span>
              <button className="icon-btn" onClick={() => setNotice(null)} aria-label="Dismiss"><Icon name="close" size={14} /></button>
            </div>
          )}
          {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={reload} /> : <Outlet />}
        </main>
      </div>
    </div>
  );
}
