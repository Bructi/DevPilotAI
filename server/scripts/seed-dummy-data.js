const path = require('path');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const { connectSQL } = require('../src/config/db');
const User = require('../src/models/sqlite/User.model');
const Project = require('../src/models/sqlite/Project.model');
const Task = require('../src/models/sqlite/Task.model');
const {
  Team,
  TeamMember,
  Sprint,
  ChatMessage,
  Notification,
  ActivityLog,
  AiConversation,
  Document,
  TeamWhiteboard,
} = require('../src/models/sqlite/index');

const hexId = () => crypto.randomBytes(12).toString('hex');
const daysAgo = (n) => new Date(Date.now() - n * 86400000);
const daysFromNow = (n) => new Date(Date.now() + n * 86400000);

const PROJECT_TEMPLATES = [
  {
    name: 'CloudPulse Observability',
    short_description: 'Distributed tracing, metrics ingestion, and real-time alerting engine.',
    description: 'High-throughput telemetry pipeline built with OpenTelemetry, ClickHouse, and React dashboards for microservice latency monitoring.',
    status: 'development',
    priority: 'critical',
    category: 'devops',
    icon: '📡',
    color: '#10b981',
    tags: ['opentelemetry', 'observability', 'clickhouse', 'alerts'],
    tech_stack: ['Go', 'ClickHouse', 'Kafka', 'React', 'Tailwind'],
  },
  {
    name: 'FinLedger Core API',
    short_description: 'Double-entry ledger service with idempotent webhook settlement.',
    description: 'PCI-ready payment ledger supporting multi-currency accounts, automated reconciliation, and audit trails.',
    status: 'testing',
    priority: 'high',
    category: 'api',
    icon: '💳',
    color: '#38bdf8',
    tags: ['fintech', 'ledger', 'webhooks', 'idempotency'],
    tech_stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'NovaSearch RAG Engine',
    short_description: 'Hybrid semantic + BM25 code and documentation search.',
    description: 'Vector indexing pipeline powered by Gemini embeddings, AST chunking, and sub-50ms reranking for internal engineering docs.',
    status: 'development',
    priority: 'high',
    category: 'ml_ai',
    icon: '🧠',
    color: '#8b5cf6',
    tags: ['rag', 'gemini', 'embeddings', 'search'],
    tech_stack: ['Python', 'FastAPI', 'LangChain', 'Qdrant', 'Gemini'],
  },
  {
    name: 'PulseMobile Field App',
    short_description: 'Offline-first React Native app for field operations & sync.',
    description: 'Mobile companion with SQLite offline queue, background sync, barcode scanning, and push notifications.',
    status: 'planning',
    priority: 'medium',
    category: 'mobile',
    icon: '📱',
    color: '#f59e0b',
    tags: ['react-native', 'offline-first', 'sqlite', 'sync'],
    tech_stack: ['React Native', 'Expo', 'SQLite', 'Zustand'],
  },
  {
    name: 'Aegis Zero-Trust Gateway',
    short_description: 'Edge authentication proxy with RBAC and rate-limiting.',
    description: 'API gateway handling JWT rotation, mTLS service-to-service auth, and per-tenant quota enforcement.',
    status: 'deployment',
    priority: 'critical',
    category: 'api',
    icon: '🛡️',
    color: '#ef4444',
    tags: ['security', 'rbac', 'jwt', 'gateway'],
    tech_stack: ['Rust', 'Envoy', 'Node.js', 'SQLite'],
  },
  {
    name: 'DataForge ETL Studio',
    short_description: 'Visual DAG builder for warehouse transformations and QA.',
    description: 'Low-latency data pipeline orchestrator with schema drift detection, dbt integration, and lineage graphs.',
    status: 'completed',
    priority: 'medium',
    category: 'data',
    icon: '📊',
    color: '#10b981',
    tags: ['etl', 'dbt', 'pipelines', 'analytics'],
    tech_stack: ['Python', 'DuckDB', 'React', 'Apache Arrow'],
  },
  {
    name: 'Veloce Design System',
    short_description: 'Accessible UI primitives and token pipeline for web apps.',
    description: 'Shared component library with dark/light/AMOLED tokens, keyboard navigation, and automated visual regression.',
    status: 'completed',
    priority: 'low',
    category: 'web',
    icon: '🎨',
    color: '#ec4899',
    tags: ['design-system', 'a11y', 'tokens', 'ui'],
    tech_stack: ['React 19', 'Vite', 'CSS Variables', 'Playwright'],
  },
  {
    name: 'ShipDock CI Runner',
    short_description: 'Ephemeral container build runners with remote layer caching.',
    description: 'Self-hosted CI orchestrator reducing monorepo build times by 65% using content-addressable artifact caching.',
    status: 'development',
    priority: 'high',
    category: 'devops',
    icon: '🚢',
    color: '#06b6d4',
    tags: ['ci-cd', 'containers', 'caching', 'build'],
    tech_stack: ['Go', 'Docker', 'BuildKit', 'SQLite'],
  },
];

const TASK_BANK = [
  { title: 'Implement JWT refresh token rotation with reuse detection', type: 'task', status: 'completed', priority: 'critical', points: 5, tags: ['auth', 'security'] },
  { title: 'Add OpenAPI 3.1 schema generation for v2 endpoints', type: 'story', status: 'in_progress', priority: 'high', points: 5, tags: ['api', 'docs'] },
  { title: 'Fix race condition in WebSocket room reconnect handler', type: 'bug', status: 'review', priority: 'critical', points: 3, tags: ['sockets', 'bugfix'] },
  { title: 'Build keyboard-first Ctrl+K command palette', type: 'story', status: 'completed', priority: 'medium', points: 3, tags: ['ui', 'ux'] },
  { title: 'Optimize SQLite WAL mode and connection busy_timeout', type: 'task', status: 'completed', priority: 'high', points: 2, tags: ['sqlite', 'perf'] },
  { title: 'Add rate-limit headers (X-RateLimit-Remaining) to responses', type: 'task', status: 'todo', priority: 'medium', points: 2, tags: ['middleware'] },
  { title: 'Create automated smoke test suite for auth & projects API', type: 'task', status: 'testing', priority: 'high', points: 5, tags: ['testing'] },
  { title: 'Design empty state and onboarding checklist for new workspaces', type: 'story', status: 'backlog', priority: 'low', points: 3, tags: ['ux', 'onboarding'] },
  { title: 'Stream Gemini AI responses over Server-Sent Events', type: 'epic', status: 'backlog', priority: 'high', points: 8, tags: ['ai', 'gemini'] },
  { title: 'Add CSV and JSON export for sprint velocity reports', type: 'task', status: 'todo', priority: 'medium', points: 3, tags: ['analytics'] },
];

const seedDummyData = async () => {
  await connectSQL();

  // 0. Ensure 5 additional realistic users exist
  const dummyUsers = [
    { name: 'Riya Sharma', email: 'riya.sharma@devpilot.dev' },
    { name: 'Arjun Mehta', email: 'arjun.mehta@devpilot.dev' },
    { name: 'Kabir Verma', email: 'kabir.verma@devpilot.dev' },
    { name: 'Neha Patel', email: 'neha.patel@devpilot.dev' },
    { name: 'Vikram Singh', email: 'vikram.singh@devpilot.dev' },
  ];
  let usersAdded = 0;
  for (const du of dummyUsers) {
    const existing = await User.findOne({ where: { email: du.email } });
    if (!existing) {
      await User.create({
        name: du.name,
        email: du.email,
        password_hash: 'Password@123',
        is_verified: true,
        is_active: true,
      });
      usersAdded++;
    } else {
      // Ensure password is valid (fixes any previously double-hashed seed)
      const ok = await existing.comparePassword('Password@123');
      if (!ok) {
        existing.password_hash = 'Password@123';
        await existing.save();
      }
    }
  }

  const users = await User.findAll({ attributes: ['id', 'name', 'email'] });
  if (users.length === 0) {
    console.error('❌ No users found in SQLite. Please register at least one user first.');
    process.exit(1);
  }

  const userIds = users.map(u => u.id);
  const primaryUser = users.find(u => u.email === 'aniketdhoke092@gmail.com') || users[0];

  // Ensure all users are members of all existing teams too
  const existingTeams = await Team.findAll();
  for (const t of existingTeams) {
    for (const uid of userIds) {
      const hasMember = await TeamMember.findOne({ where: { team_id: t.id, user_id: uid } });
      if (!hasMember) {
        await TeamMember.create({
          team_id: t.id,
          user_id: uid,
          role: uid === t.owner_id ? 'owner' : 'member',
          status: 'active',
        });
      }
    }
  }

  // 1. Ensure extra teams exist
  const extraTeams = [
    { name: 'Core Platform', description: 'Backend APIs, SQLite storage, and auth infrastructure' },
    { name: 'AI & Data Lab', description: 'Gemini 2.5 Flash workflows, RAG pipelines, and analytics' },
    { name: 'Design & Frontend', description: 'Workbench UI, Kanban interactions, and Excalidraw sync' },
  ];

  const allTeams = await Team.findAll();
  const existingTeamNames = new Set(allTeams.map(t => t.name));

  for (const t of extraTeams) {
    if (!existingTeamNames.has(t.name)) {
      const createdTeam = await Team.create({
        name: t.name,
        description: t.description,
        owner_id: primaryUser.id,
        is_active: true,
      });
      for (let i = 0; i < userIds.length; i++) {
        await TeamMember.create({
          team_id: createdTeam.id,
          user_id: userIds[i],
          role: userIds[i] === primaryUser.id ? 'owner' : 'admin',
          status: 'active',
        });
      }
      await TeamWhiteboard.create({
        team_id: createdTeam.id,
        elements: [
          {
            id: hexId(),
            type: 'rectangle',
            x: 100,
            y: 100,
            width: 240,
            height: 110,
            strokeColor: '#10b981',
            backgroundColor: 'transparent',
          },
        ],
        appState: { viewBackgroundColor: '#0b0d0e' },
      });
    }
  }

  // 1b. Ensure ALL users are members of ALL existing projects so every user sees a rich workspace
  const allExistingProjects = await Project.find({}).lean();
  for (const proj of allExistingProjects) {
    const existingMembers = Array.isArray(proj.members) ? [...proj.members] : [];
    const memberIds = new Set(existingMembers.map(m => m.user_id));
    let changed = false;
    for (let idx = 0; idx < userIds.length; idx++) {
      const uid = userIds[idx];
      if (uid !== proj.owner_id && !memberIds.has(uid)) {
        existingMembers.push({
          user_id: uid,
          role: idx % 3 === 0 ? 'project_manager' : idx % 2 === 0 ? 'developer' : 'tester',
          joined_at: daysAgo(15),
        });
        changed = true;
      }
    }
    if (changed) {
      await Project.findByIdAndUpdate(proj.id, { members: existingMembers });
    }
  }

  // 1c. Seed team-level chat messages across all teams from all users
  const teamChatLines = [
    'Morning team! Synced the latest SQLite schema updates.',
    'Can someone review the Kanban drag-and-drop PR?',
    'Gemini 2.5 Flash code review caught a timeout edge case — patched!',
    'Updated the architecture whiteboard with the new auth flow.',
    'Sprint velocity is looking strong this week, 18 points burned so far.',
    'Deployment pipeline passed all smoke tests on staging.',
  ];
  for (const t of existingTeams) {
    const existingTeamMsgs = await ChatMessage.countDocuments({ team_id: t.id });
    if (existingTeamMsgs < 6) {
      for (let i = 0; i < teamChatLines.length; i++) {
        await ChatMessage.create({
          team_id: t.id,
          sender_id: userIds[i % userIds.length],
          content: teamChatLines[i],
          channel: 'general',
          type: 'text',
        });
      }
    }
  }

  // 2. Seed Projects (skip if already seeded by name)
  const existingProjects = await Project.find({}).lean();
  const existingProjNames = new Set(existingProjects.map(p => p.name));

  const createdProjects = [];
  for (let i = 0; i < PROJECT_TEMPLATES.length; i++) {
    const tpl = PROJECT_TEMPLATES[i];
    if (existingProjNames.has(tpl.name)) continue;

    const ownerId = userIds[i % userIds.length];
    const members = userIds.map((uid, idx) => ({
      user_id: uid,
      role: uid === ownerId ? 'admin' : idx === 1 ? 'project_manager' : 'developer',
      joined_at: daysAgo(20 - i),
    }));

    const proj = await Project.create({
      ...tpl,
      owner_id: ownerId,
      members,
      start_date: daysAgo(30 - i * 2),
      deadline: daysFromNow(14 + i * 5),
      milestones: [
        { title: 'Architecture & Schema Freeze', description: 'Finalize SQLite tables and API contracts', due_date: daysAgo(10), is_completed: true, completed_at: daysAgo(11), color: '#10b981' },
        { title: 'Alpha Integration', description: 'End-to-end client/server integration', due_date: daysFromNow(7), is_completed: tpl.status === 'completed', color: '#38bdf8' },
        { title: 'Production Release', description: 'Load testing, security audit, and deploy', due_date: daysFromNow(21), is_completed: tpl.status === 'completed', color: '#f59e0b' },
      ],
      progress: { total_tasks: 0, completed_tasks: 0, completion_percentage: 0 },
    });
    createdProjects.push(proj);
  }

  // 3. Seed Tasks, Sprints, Documents, Chat, Notifications, ActivityLogs, AI Conversations
  let tasksAdded = 0;
  let sprintsAdded = 0;
  let docsAdded = 0;
  let chatsAdded = 0;
  let notifsAdded = 0;
  let logsAdded = 0;
  let convsAdded = 0;

  for (let pIdx = 0; pIdx < createdProjects.length; pIdx++) {
    const proj = createdProjects[pIdx];
    const projTaskIds = [];
    let completedCount = 0;

    // 7-8 tasks per project
    const taskCount = 7 + (pIdx % 2);
    for (let tIdx = 0; tIdx < taskCount; tIdx++) {
      const tpl = TASK_BANK[(pIdx * 3 + tIdx) % TASK_BANK.length];
      const status = proj.status === 'completed' ? 'completed' : tpl.status;
      if (status === 'completed') completedCount++;

      const task = await Task.create({
        project_id: proj.id,
        title: `${tpl.title} (${proj.name.split(' ')[0]})`,
        description: `Engineering work item for ${proj.name}: ${tpl.title.toLowerCase()}. Includes unit verification and code review.`,
        type: tpl.type,
        status,
        priority: tpl.priority,
        assignees: [userIds[(pIdx + tIdx) % userIds.length]],
        reporter_id: proj.owner_id,
        story_points: tpl.points,
        estimated_hours: tpl.points * 2.5,
        logged_hours: status === 'completed' ? tpl.points * 2 : tpl.points * 0.5,
        due_date: daysFromNow(3 + tIdx * 2),
        completed_at: status === 'completed' ? daysAgo(tIdx + 1) : null,
        tags: tpl.tags,
        kanban_order: tIdx,
        checklist: [
          { text: 'Write implementation', is_done: status !== 'backlog' && status !== 'todo' },
          { text: 'Add verification tests', is_done: status === 'completed' || status === 'testing' },
          { text: 'Peer review approved', is_done: status === 'completed' },
        ],
        comments: [
          {
            author_id: userIds[(tIdx + 1) % userIds.length],
            content: 'Looks solid — let us benchmark edge cases before merging.',
            created_at: daysAgo(1),
          },
        ],
      });
      projTaskIds.push(task.id);
      tasksAdded++;
    }

    await Project.findByIdAndUpdate(proj.id, {
      'progress.total_tasks': taskCount,
      'progress.completed_tasks': completedCount,
      'progress.completion_percentage': Math.round((completedCount / taskCount) * 100),
    });

    // 2 Sprints per project (1 active, 1 completed or planned)
    await Sprint.create({
      project_id: proj.id,
      name: `Sprint ${12 + pIdx} — Core Delivery`,
      goal: `Deliver primary ${proj.category} milestones and stabilize test coverage`,
      status: proj.status === 'completed' ? 'completed' : 'active',
      start_date: daysAgo(7),
      end_date: daysFromNow(7),
      tasks: projTaskIds.slice(0, 5),
      total_story_points: 21,
      completed_story_points: proj.status === 'completed' ? 21 : 11,
      velocity: 21,
      ai_plan: {
        suggestions: ['Prioritize critical-path auth & schema tasks first', 'Keep WIP limit at 3 items per engineer'],
        risk_warnings: ['External API rate limits during load tests'],
      },
      burndown_data: [
        { date: daysAgo(6), remaining_points: 21, completed_points: 0 },
        { date: daysAgo(4), remaining_points: 16, completed_points: 5 },
        { date: daysAgo(2), remaining_points: 12, completed_points: 9 },
        { date: daysAgo(0), remaining_points: 10, completed_points: 11 },
      ],
    });
    sprintsAdded++;

    await Sprint.create({
      project_id: proj.id,
      name: `Sprint ${13 + pIdx} — Hardening & Polish`,
      goal: 'Performance profiling, edge-case coverage, and release readiness',
      status: 'planned',
      start_date: daysFromNow(8),
      end_date: daysFromNow(22),
      tasks: projTaskIds.slice(5),
      total_story_points: 13,
      completed_story_points: 0,
    });
    sprintsAdded++;

    // Documents (2 per project)
    await Document.create({
      project_id: proj.id,
      created_by: proj.owner_id,
      title: `${proj.name} — Architecture & Technical Spec`,
      type: 'technical',
      content: `# ${proj.name}\n\n## Overview\n${proj.description}\n\n## Stack\n${proj.tech_stack.map(s => `- ${s}`).join('\n')}\n\n## Milestones\n- Schema & API contract freeze\n- Integration & automated verification\n- Production rollout`,
      is_ai_generated: true,
      tags: proj.tags,
      is_published: true,
    });
    docsAdded++;

    await Document.create({
      project_id: proj.id,
      created_by: proj.owner_id,
      title: `${proj.name} — API & Runbook`,
      type: 'api_docs',
      content: `# API Reference — ${proj.name}\n\n## Health Check\n\`GET /api/health\` returns \`200 OK\`.\n\n## Authentication\nBearer JWT required for all workspace endpoints.`,
      is_ai_generated: false,
      tags: ['api', 'runbook'],
      is_published: true,
    });
    docsAdded++;

    // Chat messages (3 per project)
    const chatLines = [
      'Pushed the latest SQLite migration and verified all endpoints.',
      'Kanban board is updated for this sprint — check the review column.',
      'Gemini 2.5 Flash review flagged one timeout edge case; fixed in latest commit.',
    ];
    for (let cIdx = 0; cIdx < chatLines.length; cIdx++) {
      await ChatMessage.create({
        project_id: proj.id,
        sender_id: userIds[(pIdx + cIdx) % userIds.length],
        content: chatLines[cIdx],
        channel: 'general',
        type: 'text',
      });
      chatsAdded++;
    }

    // Activity logs (3 per project)
    await ActivityLog.create({
      project_id: proj.id,
      user_id: proj.owner_id,
      action: 'project_created',
      entity_type: 'project',
      entity_id: proj.id,
      entity_name: proj.name,
    });
    await ActivityLog.create({
      project_id: proj.id,
      user_id: userIds[(pIdx + 1) % userIds.length],
      action: 'sprint_started',
      entity_type: 'sprint',
      entity_name: `Sprint ${12 + pIdx} — Core Delivery`,
    });
    await ActivityLog.create({
      project_id: proj.id,
      user_id: proj.owner_id,
      action: 'document_generated',
      entity_type: 'ai',
      entity_name: `${proj.name} — Architecture & Technical Spec`,
    });
    logsAdded += 3;

    // AI Conversation (1 per project)
    await AiConversation.create({
      project_id: proj.id,
      user_id: proj.owner_id,
      title: `${proj.name} — Sprint & Architecture Review`,
      context_type: 'sprint_planning',
      messages: [
        { role: 'user', content: `How should we structure Sprint ${12 + pIdx} for ${proj.name}?`, timestamp: daysAgo(2) },
        { role: 'assistant', content: `Prioritize the ${proj.tech_stack[0]} core interfaces first, keep story points under 25 per 2-week cycle, and gate merges on automated smoke tests.`, timestamp: daysAgo(2) },
      ],
    });
    convsAdded++;
  }

  // 4. Dense Notifications & AI Conversations for ALL users
  const notifTypes = [
    { type: 'task_assigned', title: 'New Sprint Task Assigned', msg: (p) => `You were assigned a critical task in ${p.name}.` },
    { type: 'mention', title: 'You were mentioned in Team Chat', msg: (p) => `Riya mentioned you in ${p.name} discussion.` },
    { type: 'code_review', title: 'AI Code Review Complete', msg: (p) => `Gemini 2.5 Flash completed review for ${p.name}.` },
    { type: 'sprint_start', title: 'Sprint 14 Started', msg: (p) => `Active sprint kicked off in ${p.name}.` },
  ];
  const allProjs = await Project.find({ is_deleted: false }).lean();
  for (let uIdx = 0; uIdx < userIds.length; uIdx++) {
    const uid = userIds[uIdx];
    const existingNotifs = await Notification.countDocuments({ user_id: uid });
    if (existingNotifs < 5 && allProjs.length > 0) {
      for (let n = 0; n < Math.min(6, allProjs.length); n++) {
        const p = allProjs[(uIdx + n) % allProjs.length];
        const nt = notifTypes[n % notifTypes.length];
        await Notification.create({
          user_id: uid,
          type: nt.type,
          title: nt.title,
          message: nt.msg(p),
          is_read: n > 3,
          action_url: `/projects/${p.id}/board`,
          project_id: p.id,
          from_user_id: userIds[(uIdx + 1) % userIds.length],
        });
        notifsAdded++;
      }
    }

    const existingConvs = await AiConversation.countDocuments({ user_id: uid });
    if (existingConvs === 0 && allProjs.length > 0) {
      const p = allProjs[uIdx % allProjs.length];
      await AiConversation.create({
        project_id: p.id,
        user_id: uid,
        title: `${p.name} — Engineering Copilot`,
        context_type: 'code_review',
        messages: [
          { role: 'user', content: `Summarize top technical risks for ${p.name}.`, timestamp: daysAgo(1) },
          { role: 'assistant', content: `1. Enforce strict input validation on all API routes.\n2. Keep SQLite WAL mode enabled for concurrent reads.\n3. Add automated smoke tests before release.`, timestamp: daysAgo(1) },
        ],
      });
      convsAdded++;
    }
  }

  console.log('✅ Dummy data seeded successfully:');
  console.log({
    usersAdded,
    totalUsers: users.length,
    projectsAdded: createdProjects.length,
    tasksAdded,
    sprintsAdded,
    docsAdded,
    chatsAdded,
    notifsAdded,
    logsAdded,
    convsAdded,
  });
  process.exit(0);
};

seedDummyData().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
