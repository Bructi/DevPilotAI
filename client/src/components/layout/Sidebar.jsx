import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, Kanban, Zap, Users, BarChart3,
  Bot, FileText, Bell, Settings, User, ChevronLeft, ChevronRight,
  Rocket, LogOut, Plus, Sparkles,
} from 'lucide-react';
import { useUIStore, useAuthStore } from '../../store';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';


const navMain = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: Users, label: 'Teams', to: '/teams' },
  { icon: FolderKanban, label: 'Projects', to: '/projects' },
  { icon: Bell, label: 'Notifications', to: '/notifications' },
];

const navProject = (id) => [
  { icon: LayoutDashboard, label: 'Overview', to: `/projects/${id}` },
  { icon: Kanban, label: 'Kanban Board', to: `/projects/${id}/board` },
  { icon: Zap, label: 'Sprint Planner', to: `/projects/${id}/sprints` },
  { icon: Users, label: 'Team', to: `/projects/${id}/team` },
  { icon: BarChart3, label: 'Analytics', to: `/projects/${id}/analytics` },
  { icon: Bot, label: 'AI Assistant', to: `/projects/${id}/ai` },
  { icon: FileText, label: 'Documents', to: `/projects/${id}/docs` },
];

const navBottom = [
  { icon: User, label: 'Profile', to: '/profile' },
  { icon: Settings, label: 'Settings', to: '/settings' },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, sidebarOpen } = useUIStore();
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  
  const projectId = location.pathname.match(/\/projects\/([^/]+)/)?.[1];

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // ignore logout API errors
    }
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
  };

  return (
    <aside className={`app-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'mobile-open' : ''}`}>
      <div style={{ 
        padding: sidebarCollapsed ? '20px 0' : '20px 16px', 
        borderBottom: '1px solid var(--border-color)', 
        display: 'flex', 
        flexDirection: sidebarCollapsed ? 'column' : 'row',
        alignItems: 'center', 
        justifyContent: sidebarCollapsed ? 'center' : 'space-between',
        gap: sidebarCollapsed ? 16 : 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Rocket size={16} color="white" />
          </div>
          {!sidebarCollapsed && (
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>DevPilot</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.04em' }}>Workspace</div>
            </div>
          )}
        </div>
        <button onClick={toggleSidebar} className="btn btn-ghost btn-icon" style={{ color: '#64748b', flexShrink: 0 }} title={sidebarCollapsed ? 'Expand' : 'Collapse'}>
          {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <NavSection label="Main" collapsed={sidebarCollapsed}>
          {navMain.map(item => (
            <SidebarNavItem key={item.to} {...item} collapsed={sidebarCollapsed} />
          ))}
        </NavSection>

        {!sidebarCollapsed && (
          <button
            onClick={() => navigate('/projects?new=true')}
            style={{ margin: '8px 4px', padding: '8px 12px', background: 'rgba(16,185,129,0.08)', border: '1px dashed rgba(16,185,129,0.32)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-primary-light)', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.16)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(16,185,129,0.08)'}
          >
            <Plus size={14} /> New Project
          </button>
        )}

        {projectId && (
          <NavSection label="Project" collapsed={sidebarCollapsed}>
            {navProject(projectId).map(item => (
              <SidebarNavItem key={item.to} {...item} collapsed={sidebarCollapsed} />
            ))}
          </NavSection>
        )}

        {!sidebarCollapsed && (
          <div style={{ margin: '8px 4px', padding: '12px 14px', background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <Sparkles size={12} style={{ color: '#818cf8' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#818cf8', letterSpacing: '0.05em' }}>AI POWERED</span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Sprint planning, code review & doc generation ready</p>
          </div>
        )}
      </div>

      <div style={{ padding: '8px 8px', borderTop: '1px solid var(--border-color)' }}>
        {navBottom.map(item => (
          <SidebarNavItem key={item.to} {...item} collapsed={sidebarCollapsed} />
        ))}

        <div style={{ marginTop: 8, padding: sidebarCollapsed ? '8px 4px' : '10px 12px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-glass)' }}>
          <div className="avatar avatar-sm" style={{ flexShrink: 0 }}>
            {user?.avatar && user.avatar.length > 500 ? <img src={user.avatar} style={{ width: '100%', height: '100%', borderRadius: '50%' }} onError={(e) => e.target.style.display = 'none'} /> : (user?.name?.[0]?.toUpperCase() || 'U')}
          </div>
          {!sidebarCollapsed && (
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name || 'User'}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
            </div>
          )}
          {!sidebarCollapsed && (
            <button onClick={handleLogout} className="btn btn-ghost btn-icon" style={{ color: 'var(--text-muted)', padding: 4 }} title="Logout">
              <LogOut size={14} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

function NavSection({ label, children, collapsed }) {
  return (
    <div>
      {!collapsed && (
        <div style={{ padding: '8px 12px 4px', fontSize: '0.65rem', fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

function SidebarNavItem({ icon: Icon, label, to, collapsed }) {
  return (
    <NavLink
      to={to}
      end={to === '/dashboard' || to.split('/').length === 3}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: collapsed ? '10px 18px' : '9px 12px',
        borderRadius: 10,
        textDecoration: 'none',
        color: isActive ? '#818cf8' : '#94a3b8',
        background: isActive ? 'rgba(99,102,241,0.12)' : 'transparent',
        border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
        transition: 'all 0.2s',
        fontSize: '0.875rem',
        fontWeight: isActive ? 600 : 400,
        marginBottom: 2,
        justifyContent: collapsed ? 'center' : 'flex-start',
      })}
      title={collapsed ? label : undefined}
    >
      <Icon size={18} style={{ flexShrink: 0 }} />
      {!collapsed && <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>}
    </NavLink>
  );
}
