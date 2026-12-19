import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Bell, Search, Sun, Moon, Monitor, Menu, Sparkles, X, ArrowRight } from 'lucide-react';
import { useUIStore, useAuthStore, useNotificationStore } from '../../store';

const themes = [
  { value: 'dark', icon: Moon, label: 'Dark' },
  { value: 'light', icon: Sun, label: 'Light' },
  { value: 'amoled', icon: Monitor, label: 'AMOLED' },
];


const useBreadcrumbs = () => {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  const crumbs = [{ label: 'Home', to: '/dashboard' }];
  let path = '';
  parts.forEach((part) => {
    path += `/${part}`;
    const label = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ');
    crumbs.push({ label: part.length === 24 ? '...' : label, to: path });
  });
  return crumbs;
};

export default function Topbar() {
  const { sidebarCollapsed, setSidebarOpen } = useUIStore();
  const { theme, setTheme } = useUIStore();
  const { unreadCount } = useNotificationStore();
  const { user } = useAuthStore();
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const breadcrumbs = useBreadcrumbs();
  const navigate = useNavigate();
  const location = useLocation();

  const projectIdMatch = location.pathname.match(/\/projects\/([^/]+)/);
  const activeProjectId = projectIdMatch?.[1];

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const quickCommands = [
    { label: 'Dashboard', to: '/dashboard', group: 'Navigate' },
    { label: 'Projects', to: '/projects', group: 'Navigate' },
    { label: 'New Project', to: '/projects?new=true', group: 'Actions' },
    { label: 'Teams', to: '/teams', group: 'Navigate' },
    { label: 'Notifications', to: '/notifications', group: 'Navigate' },
    { label: 'Settings', to: '/settings', group: 'Navigate' },
    { label: 'Profile', to: '/profile', group: 'Navigate' },
    ...(activeProjectId ? [
      { label: 'Project Kanban Board', to: `/projects/${activeProjectId}/board`, group: 'Project' },
      { label: 'Project Sprint Planner', to: `/projects/${activeProjectId}/sprints`, group: 'Project' },
      { label: 'Project AI Assistant', to: `/projects/${activeProjectId}/ai`, group: 'Project' },
    ] : []),
  ].filter(item => item.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <>
    <header className={`topbar-header ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <button className="btn btn-ghost btn-icon mobile-menu-btn" onClick={() => setSidebarOpen(true)} title="Open menu">
        <Menu size={18} />
      </button>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden' }}>
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={`${crumb.to}-${i}`}>
            {i > 0 && <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>/</span>}
            <Link
              to={crumb.to}
              style={{
                color: i === breadcrumbs.length - 1 ? 'var(--text-primary)' : 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: i === breadcrumbs.length - 1 ? 600 : 400,
                whiteSpace: 'nowrap',
              }}
            >
              {crumb.label}
            </Link>
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setCmdOpen(true)}
          style={{ color: 'var(--text-muted)', border: '1px solid var(--border-color)', background: 'var(--bg-tertiary)', gap: 8, padding: '5px 10px' }}
          title="Command Palette (Ctrl+K)"
        >
          <Search size={14} />
          <span className="hidden-mobile" style={{ fontSize: '0.78rem' }}>Search</span>
          <kbd className="hidden-mobile" style={{ fontSize: '0.68rem', padding: '1px 5px', borderRadius: 4, border: '1px solid var(--border-color-light)', color: 'var(--text-muted)' }}>Ctrl K</kbd>
        </button>

        <button
          className="btn btn-sm"
          onClick={() => navigate(activeProjectId ? `/projects/${activeProjectId}/ai` : '/projects')}
          style={{
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.28)',
            color: 'var(--color-primary-light)',
            gap: 6,
            padding: '5px 10px',
          }}
          title="Open AI Assistant"
        >
          <Sparkles size={14} />
          <span className="hidden-mobile">AI</span>
        </button>

        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            style={{ color: '#94a3b8' }}
            title="Theme"
          >
            {theme === 'light' ? <Sun size={18} /> : theme === 'amoled' ? <Monitor size={18} /> : <Moon size={18} />}
          </button>
          {themeMenuOpen && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 99 }} onClick={() => setThemeMenuOpen(false)} />
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                borderRadius: 10, padding: 8, zIndex: 100, minWidth: 140,
                boxShadow: 'var(--shadow-md)',
              }}>
                {themes.map(t => (
                  <button
                    key={t.value}
                    onClick={() => { setTheme(t.value); setThemeMenuOpen(false); }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', borderRadius: 8, border: 'none',
                      background: theme === t.value ? 'rgba(99,102,241,0.15)' : 'transparent',
                      color: theme === t.value ? '#818cf8' : 'var(--text-secondary)',
                      cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
                    }}
                  >
                    <t.icon size={14} /> {t.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <Link to="/notifications" style={{ position: 'relative', textDecoration: 'none' }}>
          <button className="btn btn-ghost btn-icon" style={{ color: '#94a3b8' }} title="Notifications">
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 4, right: 4,
                width: 16, height: 16, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white', fontSize: '0.6rem', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </Link>

        <Link to="/profile" style={{ textDecoration: 'none' }}>
          <div className="avatar avatar-sm" style={{ cursor: 'pointer', border: '2px solid rgba(99,102,241,0.4)' }}>
            {user?.avatar && user.avatar.length > 500 ? (
              <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} onError={(e) => e.target.style.display = 'none'} />
            ) : (
              user?.name?.[0]?.toUpperCase() || 'U'
            )}
          </div>
        </Link>
      </div>
    </header>

    {cmdOpen && (
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 100,
          background: 'rgba(0, 0, 0, 0.65)',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          paddingTop: '14vh', paddingLeft: 16, paddingRight: 16,
        }}
        onClick={() => setCmdOpen(false)}
      >
        <div
          style={{
            width: '100%', maxWidth: 520,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color-light)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
          }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--border-color)' }}>
            <Search size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              autoFocus
              type="text"
              value={cmdQuery}
              onChange={e => setCmdQuery(e.target.value)}
              placeholder="Jump to page or action..."
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: 'var(--text-primary)', fontSize: '0.92rem',
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && quickCommands.length > 0) {
                  navigate(quickCommands[0].to);
                  setCmdOpen(false);
                  setCmdQuery('');
                }
              }}
            />
            <button className="btn btn-ghost btn-icon" onClick={() => setCmdOpen(false)} style={{ padding: 4 }}>
              <X size={15} />
            </button>
          </div>
          <div style={{ maxHeight: 300, overflowY: 'auto', padding: 8 }}>
            {quickCommands.length === 0 ? (
              <div style={{ padding: '20px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No matching destinations
              </div>
            ) : (
              quickCommands.map((cmd) => (
                <button
                  key={cmd.to}
                  onClick={() => { navigate(cmd.to); setCmdOpen(false); setCmdQuery(''); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '9px 12px', borderRadius: 8, border: 'none', background: 'transparent',
                    color: 'var(--text-secondary)', fontSize: '0.86rem', cursor: 'pointer', textAlign: 'left',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-glass-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <span>{cmd.label}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {cmd.group} <ArrowRight size={12} />
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    )}
    </>
  );
}
