import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  FolderKanban, CheckCircle2, Zap, TrendingUp,
  ArrowRight, Plus, Activity, Bot, Sparkles, Target,
} from 'lucide-react';
import { analyticsAPI, projectAPI } from '../services/api';
import { useAuthStore } from '../store';
import { format } from 'date-fns';

const statusColors = {
  planning: '#6366f1', development: '#3b82f6', testing: '#f59e0b',
  deployment: '#10b981', completed: '#10b981', paused: '#94a3b8', maintenance: '#8b5cf6',
};

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { data: overview } = useQuery({ queryKey: ['analytics-overview'], queryFn: () => analyticsAPI.getOverview().then(r => r.data) });
  const { data: projectsData } = useQuery({ queryKey: ['projects-recent'], queryFn: () => projectAPI.getAll({ limit: 6, sort: '-updatedAt' }).then(r => r.data) });

  const stats = [
    { label: 'Total Projects', value: overview?.totalProjects ?? '–', icon: FolderKanban, color: 'var(--color-primary-light)' },
    { label: 'Active Tasks', value: overview?.activeTasks ?? '–', icon: Target, color: 'var(--color-info)' },
    { label: 'Completed Projects', value: overview?.completedProjects ?? '–', icon: CheckCircle2, color: 'var(--color-success)' },
    { label: 'Active Sprints', value: overview?.activeSprints ?? '–', icon: Zap, color: 'var(--color-warning)' },
  ];

  const recentProjects = projectsData?.projects || [];
  const primaryProjectId = recentProjects[0]?._id;

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: 4, color: 'var(--text-primary)' }}>
            {greeting}, {user?.name?.split(' ')[0] || 'Developer'}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
            {format(new Date(), 'EEEE, MMMM do yyyy')} · Engineering overview
          </p>
        </div>
        <Link to="/projects?new=true" className="btn btn-primary" style={{ gap: 8, textDecoration: 'none' }}>
          <Plus size={15} /> New Project
        </Link>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 1,
        background: 'var(--border-color)',
        border: '1px solid var(--border-color)',
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ background: 'var(--bg-secondary)', padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: 4 }}>{stat.label}</div>
              <div className="mono" style={{ fontSize: '1.55rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>{stat.value}</div>
            </div>
            <stat.icon size={18} style={{ color: stat.color, flexShrink: 0 }} />
          </div>
        ))}
      </div>

      <div className="dashboard-main-grid">

        <div>
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>Recent Projects</h2>
              <Link to="/projects" style={{ fontSize: '0.8rem', color: 'var(--color-primary-light)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentProjects.length > 0 ? (
                recentProjects.map(project => (
                  <ProjectCard key={project._id} project={project} />
                ))
              ) : (
                <EmptyProjects />
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          <div className="card" style={{ padding: 22, borderColor: 'rgba(94,106,210,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={17} color="white" />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text-primary)' }}>AI Assistant</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--color-primary-light)' }}>DevPilot AI Engine</div>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginBottom: 14, lineHeight: 1.5 }}>
              Generate sprint plans, review code, and draft technical docs from your project context.
            </p>
            <Link to={primaryProjectId ? `/projects/${primaryProjectId}/ai` : '/projects'} className="btn btn-secondary" style={{ width: '100%', textDecoration: 'none', justifyContent: 'center', fontSize: '0.84rem' }}>
              <Sparkles size={14} /> Open AI Assistant
            </Link>
          </div>

          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={15} style={{ color: 'var(--color-success)' }} /> Quick Actions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Create a new project', to: '/projects?new=true', icon: FolderKanban, color: '#5e6ad2' },
                { label: 'Plan a sprint', to: primaryProjectId ? `/projects/${primaryProjectId}/sprints` : '/projects', icon: Zap, color: '#828fff' },
                { label: 'Review analytics', to: primaryProjectId ? `/projects/${primaryProjectId}/analytics` : '/projects', icon: TrendingUp, color: '#27a644' },
              ].map(action => (
                <Link key={action.label} to={action.to} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.84rem', fontWeight: 500, transition: 'all 0.15s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-glass-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-tertiary)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <action.icon size={14} style={{ color: action.color }} /> {action.label} <ArrowRight size={12} style={{ marginLeft: 'auto' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const progress = project.progress?.completion_percentage || 0;
  const statusColor = statusColors[project.status] || '#6366f1';

  return (
    <Link to={`/projects/${project._id}`} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--bg-glass)', borderRadius: 12, border: '1px solid var(--border-color)', textDecoration: 'none', transition: 'all 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-glass-hover)'; e.currentTarget.style.borderColor = 'var(--border-color-light)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-glass)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${statusColor}1a`, border: `1px solid ${statusColor}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
        {project.icon || '📁'}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{project.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <div style={{ flex: 1, height: 4, background: 'var(--border-color)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: `linear-gradient(90deg, ${statusColor}, ${statusColor}99)`, borderRadius: 99 }} />
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>{progress}%</span>
        </div>
      </div>
      <div style={{ fontSize: '0.72rem', fontWeight: 600, color: statusColor, textTransform: 'capitalize', flexShrink: 0 }}>
        {project.status}
      </div>
    </Link>
  );
}

function EmptyProjects() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px', color: '#475569' }}>
      <FolderKanban size={40} style={{ color: '#334155', margin: '0 auto 12px' }} />
      <p style={{ fontWeight: 600, marginBottom: 4 }}>No projects yet</p>
      <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: 16 }}>Create your first project to get started</p>
      <Link to="/projects?new=true" className="btn btn-primary btn-sm">
        <Plus size={14} /> New Project
      </Link>
    </div>
  );
}
