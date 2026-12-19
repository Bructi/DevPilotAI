import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal, Kanban, Zap, FileText, Code2, Users,
  BarChart3, ShieldCheck, ChevronDown, Check, Sparkles,
} from 'lucide-react';

const WORKBENCH_TABS = {
  board: {
    label: 'Board',
    title: 'Sprint 14 · Auth & SQLite Migration',
    items: [
      { id: 'DP-104', title: 'Migrate session store to SQLite', tag: 'Backend', status: 'In Progress', points: 5 },
      { id: 'DP-107', title: 'Add Ctrl+K command palette to topbar', tag: 'Frontend', status: 'Done', points: 3 },
      { id: 'DP-112', title: 'Configure Gemini 2.5 Flash proxy timeout', tag: 'AI Engine', status: 'Review', points: 2 },
    ],
  },
  sprint: {
    label: 'Sprint',
    title: 'Capacity & Velocity Forecast',
    summary: '24 story points scoped · 3 engineers · 10 working days',
    bars: [
      { label: 'Backend & DB', pct: 85 },
      { label: 'Client UI', pct: 68 },
      { label: 'AI Workflows', pct: 92 },
    ],
  },
  review: {
    label: 'AI Review',
    title: 'Gemini 2.5 Flash · Static Analysis',
    code: [
      { type: 'ctx', text: 'const controller = new AbortController();' },
      { type: 'ctx', text: 'const timeout = setTimeout(() => controller.abort(), 30000);' },
      { type: 'ok', text: '✓ Timeout guard prevents hanging proxy requests on ECONNREFUSED.' },
      { type: 'ok', text: '✓ Returns structured 503 status when AI engine is offline.' },
    ],
  },
};

const WORKFLOW_STEPS = [
  { num: '01', title: 'Describe', desc: 'Write a feature brief or import an existing GitHub repository directly into a workspace.' },
  { num: '02', title: 'Plan', desc: 'Break epics into estimated tasks, assign story points, and scope balanced sprints.' },
  { num: '03', title: 'Build', desc: 'Track execution on a real-time Kanban board alongside team chat and shared whiteboards.' },
  { num: '04', title: 'Ship', desc: 'Run AI code reviews, generate technical docs, and monitor velocity from one console.' },
];

const CAPABILITIES = [
  { icon: Kanban, title: 'Real-time Kanban', desc: 'Drag-and-drop task boards with instant Socket.IO sync, priorities, and subtasks.' },
  { icon: Sparkles, title: 'Gemini AI Copilot', desc: 'Context-aware sprint planning, task breakdown, and engineering Q&A.' },
  { icon: Code2, title: 'Automated Code Review', desc: 'Catch regressions, security issues, and edge cases before merging.' },
  { icon: FileText, title: 'Technical Documentation', desc: 'Generate and version SRS, API specs, and READMEs directly from project state.' },
  { icon: Users, title: 'Team Whiteboards', desc: 'Built-in Excalidraw canvases and team channels per workspace.' },
  { icon: ShieldCheck, title: 'Role-Based Access', desc: 'Granular owner, admin, developer, and viewer permissions backed by SQLite.' },
  { icon: BarChart3, title: 'Sprint Analytics', desc: 'Burndown tracking, story-point completion rates, and workload visibility.' },
  { icon: Zap, title: 'GitHub Import', desc: 'Pull repositories, metadata, and structure into DevPilot in seconds.' },
];

const FAQS = [
  { q: 'What powers the AI assistant?', a: 'DevPilot AI Engine runs on FastAPI and LangChain, configured out-of-the-box for Google Gemini (gemini-2.5-flash) and compatible OpenAI-style endpoints.' },
  { q: 'Does it require external databases?', a: 'No. All users, roles, teams, projects, tasks, sprints, documents, and chat history run in a single zero-config SQLite database.' },
  { q: 'Can multiple team members collaborate live?', a: 'Yes. Kanban updates, team chat, notifications, and Excalidraw whiteboards synchronize in real time over Socket.IO.' },
  { q: 'How is workspace access controlled?', a: 'Every workspace uses JWT authentication, refresh sessions, and role-based permissions for owners, project managers, developers, testers, and viewers.' },
];

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('board');
  const [openFaq, setOpenFaq] = useState(0);

  const tabData = WORKBENCH_TABS[activeTab];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'rgba(11, 13, 14, 0.88)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--text-primary)' }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Terminal size={15} color="#04120c" strokeWidth={2.5} />
            </div>
            <span style={{ fontWeight: 700, fontSize: '0.98rem', letterSpacing: '-0.02em' }}>DevPilot</span>
          </Link>

          <nav className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <a href="#workflow" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.86rem', fontWeight: 500 }}>Workflow</a>
            <a href="#capabilities" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.86rem', fontWeight: 500 }}>Capabilities</a>
            <a href="#faq" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.86rem', fontWeight: 500 }}>FAQ</a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/login" className="btn btn-ghost btn-sm" style={{ textDecoration: 'none' }}>Sign in</Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>Open workspace</Link>
          </div>
        </div>
      </header>

      <main>
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px 64px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <h1 style={{
                fontSize: 'clamp(2.25rem, 4.5vw, 3.6rem)',
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                color: 'var(--text-primary)',
                marginBottom: 20,
                maxWidth: 540,
              }}>
                Ship software, not status updates.
              </h1>
              <p style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: 480,
                marginBottom: 28,
              }}>
                An engineering workbench combining Kanban execution, sprint planning, shared whiteboards, and Gemini-assisted code review in one fast workspace.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none', padding: '11px 22px' }}>
                  Create workspace
                </Link>
                <Link to="/login" className="btn btn-secondary" style={{ textDecoration: 'none', padding: '11px 22px' }}>
                  Sign in
                </Link>
              </div>
              <div className="mono" style={{ marginTop: 28, fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                <span>SQLite-native persistence</span>
                <span>Socket.IO real-time sync</span>
                <span>Gemini 2.5 Flash</span>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color-light)',
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'var(--bg-tertiary)',
                borderBottom: '1px solid var(--border-color)',
              }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {Object.entries(WORKBENCH_TABS).map(([key, tab]) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      style={{
                        padding: '5px 11px',
                        borderRadius: 6,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.78rem',
                        fontWeight: 500,
                        background: activeTab === key ? 'var(--bg-secondary)' : 'transparent',
                        color: activeTab === key ? 'var(--color-primary-light)' : 'var(--text-muted)',
                        boxShadow: activeTab === key ? 'inset 0 0 0 1px var(--border-color-light)' : 'none',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>devpilot.local</span>
              </div>

              <div style={{ padding: 20, minHeight: 260 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 14 }}>
                  {tabData.title}
                </div>

                {activeTab === 'board' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {tabData.items.map((item) => (
                      <div key={item.id} style={{
                        padding: '12px 14px',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}>
                        <div style={{ minWidth: 0 }}>
                          <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 3 }}>
                            {item.id} · {item.tag}
                          </div>
                          <div style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                            {item.title}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', padding: '2px 7px', border: '1px solid var(--border-color)', borderRadius: 4 }}>
                            {item.points}pt
                          </span>
                          <span style={{
                            fontSize: '0.72rem', fontWeight: 500, padding: '2px 8px', borderRadius: 4,
                            background: item.status === 'Done' ? 'rgba(16,185,129,0.14)' : 'var(--bg-tertiary)',
                            color: item.status === 'Done' ? 'var(--color-primary-light)' : 'var(--text-secondary)',
                          }}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'sprint' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{tabData.summary}</p>
                    {tabData.bars.map((bar) => (
                      <div key={bar.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 6 }}>
                          <span style={{ color: 'var(--text-secondary)' }}>{bar.label}</span>
                          <span className="mono" style={{ color: 'var(--color-primary-light)' }}>{bar.pct}%</span>
                        </div>
                        <div style={{ height: 6, background: 'var(--bg-tertiary)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${bar.pct}%`, background: 'var(--color-primary)' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'review' && (
                  <div className="mono" style={{
                    background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                    borderRadius: 8, padding: 14, fontSize: '0.78rem', lineHeight: 1.7,
                    display: 'flex', flexDirection: 'column', gap: 6,
                  }}>
                    {tabData.code.map((line, i) => (
                      <div key={i} style={{ color: line.type === 'ok' ? 'var(--color-primary-light)' : 'var(--text-secondary)' }}>
                        {line.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px', borderBottom: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em', marginBottom: 32 }}>
            From brief to shipped build
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 28 }}>
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} style={{ borderTop: '1px solid var(--border-color-light)', paddingTop: 18 }}>
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--color-primary-light)', marginBottom: 10 }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 600, marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="capabilities" style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px', borderBottom: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em', marginBottom: 32 }}>
            Built for daily engineering work
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 1, background: 'var(--border-color)', border: '1px solid var(--border-color)', borderRadius: 10, overflow: 'hidden' }}>
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} style={{ background: 'var(--bg-primary)', padding: '22px 24px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <cap.icon size={18} style={{ color: 'var(--color-primary-light)', marginTop: 2, flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: 4 }}>{cap.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" style={{ maxWidth: 820, margin: '0 auto', padding: '64px 24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em', marginBottom: 24 }}>
            Questions
          </h2>
          <div style={{ borderTop: '1px solid var(--border-color)' }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%', padding: '18px 0', background: 'none', border: 'none',
                      color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: 500,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: 'pointer', textAlign: 'left', gap: 16,
                    }}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={16} style={{ color: 'var(--text-muted)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s', flexShrink: 0 }} />
                  </button>
                  {isOpen && (
                    <p style={{ paddingBottom: 18, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '28px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <Check size={14} style={{ color: 'var(--color-primary-light)' }} />
            <span>DevPilot AI Workbench</span>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: '0.84rem' }}>
            <Link to="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Sign in</Link>
            <Link to="/register" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Create workspace</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
