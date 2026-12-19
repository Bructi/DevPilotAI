<div align="center">

<!-- Animated Top Wave Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b0d0e,50:059669,100:10b981&height=200&section=header&text=DevPilot%20AI&fontSize=64&fontColor=f2f4f5&fontAlignY=38&desc=Ship%20software%2C%20not%20status%20updates.&descAlignY=60&descSize=18&animation=fadeIn" width="100%" alt="DevPilot AI Banner" />

<!-- Animated Typing Tagline -->
<a href="#quick-start">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&duration=2800&pause=900&color=10B981&center=true&vCenter=true&multiline=false&width=720&lines=AI-Native+Engineering+Workbench+%E2%80%A2+Gemini+2.5+Flash;Real-Time+Kanban+%2B+Excalidraw+Whiteboards+%2B+Team+Chat;Zero-Config+Unified+SQLite+%E2%80%A2+One-Command+Dev+Stack" alt="Typing SVG" />
</a>

<br/><br/>

<!-- Tech Badges -->
<p>
  <img src="https://img.shields.io/badge/React_19-0b0d0e?style=for-the-badge&logo=react&logoColor=10b981" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite_8-0b0d0e?style=for-the-badge&logo=vite&logoColor=10b981" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Express_5-0b0d0e?style=for-the-badge&logo=express&logoColor=f2f4f5" alt="Express 5" />
  <img src="https://img.shields.io/badge/Socket.IO-0b0d0e?style=for-the-badge&logo=socketdotio&logoColor=10b981" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/SQLite-0b0d0e?style=for-the-badge&logo=sqlite&logoColor=10b981" alt="SQLite" />
  <img src="https://img.shields.io/badge/FastAPI-0b0d0e?style=for-the-badge&logo=fastapi&logoColor=10b981" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Gemini_2.5_Flash-0b0d0e?style=for-the-badge&logo=google&logoColor=10b981" alt="Gemini 2.5 Flash" />
</p>

<!-- Quick Navigation Pills -->
<p>
  <a href="#-live-workbench-demos"><strong>Live Demos</strong></a> •
  <a href="#-system-architecture"><strong>Architecture</strong></a> •
  <a href="#-quick-start"><strong>Quick Start</strong></a> •
  <a href="#-demo-accounts"><strong>Demo Accounts</strong></a> •
  <a href="#-tech-stack"><strong>Tech Stack</strong></a>
</p>

</div>

---

## ✨ Why DevPilot AI?

> Most engineering teams waste hours context-switching between Jira, Miro, Notion, Slack, and ChatGPT.  
> **DevPilot AI** brings **planning, execution, whiteboarding, docs, and Gemini AI** into a single Obsidian-Slate & Emerald workbench — running locally on a **zero-config SQLite database**.

```text
  [01 Describe] ──▶ [02 AI Plans] ──▶ [03 Real-Time Build] ──▶ [04 Review & Ship]
   Feature Brief     Gemini 2.5       Kanban + Chat +          AI Code Review +
   or GitHub Repo    Story Points     Excalidraw Canvas        Auto SRS / API Docs
```

---

## 🎬 Live Workbench Demos

<details open>
<summary><strong>1. Interactive Kanban & Sprint Execution Demo</strong></summary>

```text
╭─ Sprint 14 · CloudPulse Observability ─────────────────────── [Ctrl+K] Command Palette ─╮
│                                                                                         │
│  BACKLOG (2)        IN PROGRESS (2)          REVIEW (1)              COMPLETED (3)      │
│  ┌──────────────┐   ┌──────────────────┐     ┌──────────────────┐    ┌───────────────┐  │
│  │ DP-112 [8pt] │   │ DP-104 [5pt] ●   │     │ DP-109 [3pt] ●   │    │ DP-101 [5pt]  │  │
│  │ Stream SSE   │   │ SQLite WAL Mode  │     │ Socket Reconnect │    │ JWT Rotation  │  │
│  │ from Gemini  │   │ @Riya Sharma     │     │ @Arjun Mehta     │    │ ✓ Verified    │  │
│  └──────────────┘   └──────────────────┘     └──────────────────┘    └───────────────┘  │
╰─────────────────────────────────────────────────────────────────────────────────────────╯
```
- **Persistent Drag & Drop** across all 6 columns (`Backlog`, `To Do`, `In Progress`, `Review`, `Testing`, `Completed`) via `@dnd-kit`.
- **Instant Socket.IO Sync** broadcasts task creation, movement, and completion to all connected teammates.
- **Auto Progress Tracking** recalculates project completion percentage in SQLite on every task change.

</details>

<details>
<summary><strong>2. Gemini 2.5 Flash AI Copilot & Code Review Demo</strong></summary>

```bash
$ curl -X POST http://localhost:5000/api/ai/code-review \
  -H "Authorization: Bearer <JWT>" \
  -d '{"language":"javascript","code":"app.get(\"/health\", ...)"}'
```

```markdown
### Gemini 2.5 Flash · Static Analysis
✓ Timeout guard (`AbortController`, 30s) prevents hanging proxy requests on `ECONNREFUSED`.
✓ Structured `503 Service Unavailable` returned cleanly when AI engine is offline.
✓ Zero plaintext secrets exposed in error responses.
```

- **5 Dedicated AI Workflows**: Engineering Chat, Smart Sprint Planner, Task Breakdown, Automated Code Review, and AI Kanban Board Generator.
- **Auto Documentation**: One-click generation of **SRS**, **Technical Specs**, **API Docs**, and **READMEs** saved directly into SQLite.

</details>

<details>
<summary><strong>3. One-Terminal Concurrently Dev Experience Demo</strong></summary>

```bash
$ npm run dev

[SERVER] [nodemon] watching path(s): server.js src/**/*
[SERVER] ✅ SQLite connected successfully
[SERVER] ✅ SQLite models synchronized & Roles seeded
[SERVER] 🚀 DevPilot AI Server running on http://localhost:5000
[CLIENT] VITE v8.0.16 ready in 446 ms  ➜  http://localhost:5173/
[AI]     INFO: Uvicorn running on http://0.0.0.0:8000 (Gemini 2.5 Flash)
```

</details>

---

## 🏗 System Architecture

```mermaid
flowchart LR
    U["Developer Browser\nReact 19 + Vite 8\nPort 5173"] -->|REST + JWT| S["Node.js + Express 5\nSocket.IO 4\nPort 5000"]
    U <-->|Real-Time Sync\nKanban • Chat • Whiteboard| S
    S -->|Sequelize ORM| DB[("Unified SQLite\ndevpilot_ai.sqlite\n16 Tables")]
    S -->|HTTP Proxy + 30s Timeout| AI["Python FastAPI\nLangChain\nPort 8000"]
    AI -->|OpenAI-Compatible API| G["Google Gemini\ngemini-2.5-flash"]
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+**
- **Python 3.11+**
- **Google Gemini API Key** ([Get one from Google AI Studio](https://aistudio.google.com/apikey))

### Step 1 — Install Dependencies

```bash
# Install root, server, and client dependencies
npm run install:all

# Install Python AI engine dependencies
pip install -r ai-engine/requirements.txt
```

### Step 2 — Configure Environment

1. **`server/.env`**
   ```env
   PORT=5000
   CLIENT_URL=http://localhost:5173
   AI_ENGINE_URL=http://localhost:8000
   JWT_SECRET=your_super_secret_key
   ```
2. **`ai-engine/.env`**
   ```env
   AI_API_KEY=your_gemini_api_key_here
   AI_MODEL=gemini-2.5-flash
   AI_BASE_URL=gemini
   PORT=8000
   HOST=0.0.0.0
   ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5000
   ```

### Step 3 — Seed the Pre-Loaded Workspace (Optional)

Loads **8 users, 4 teams + Excalidraw whiteboards, 12 projects, 84 Kanban tasks, 17 sprints, 27 docs, 49 chat messages, and AI conversations** into SQLite:

```bash
npm run db:seed --prefix server
```

### Step 4 — Start Everything in One Terminal

```bash
npm run dev
```

| Service | URL | Hot Reload |
| :--- | :--- | :--- |
| **Frontend (React 19 + Vite 8)** | http://localhost:5173 | Vite HMR |
| **Backend API (Express 5 + Socket.IO)** | http://localhost:5000 | `nodemon` |
| **AI Engine (FastAPI + Gemini 2.5 Flash)** | http://localhost:8000 | `uvicorn --reload` |
| **API Health Check** | http://localhost:5000/api/health | — |

---

## 🔐 Demo Accounts

Sign in instantly using the **1-Click Quick Demo Login** buttons on `/login`, or use any account below with password **`Password@123`**:

| Developer | Email | Password | Pre-Loaded Access |
| :--- | :--- | :--- | :--- |
| **Riya Sharma** | `riya.sharma@devpilot.dev` | `Password@123` | 10 Projects • 4 Teams • Notifications • AI Copilot |
| **Arjun Mehta** | `arjun.mehta@devpilot.dev` | `Password@123` | 10 Projects • 4 Teams • Notifications • AI Copilot |
| **Kabir Verma** | `kabir.verma@devpilot.dev` | `Password@123` | 10 Projects • 4 Teams • Notifications • AI Copilot |
| **Neha Patel** | `neha.patel@devpilot.dev` | `Password@123` | 10 Projects • 4 Teams • Notifications • AI Copilot |
| **Vikram Singh** | `vikram.singh@devpilot.dev` | `Password@123` | 10 Projects • 4 Teams • Notifications • AI Copilot |

---

## 🗄 Unified SQLite Commands

Run from `server/`:

| Command | Description |
| :--- | :--- |
| `npm run db:seed` | Populate SQLite with demo users, teams, projects, tasks, sprints, docs, and chats |
| `npm run db:export` | Export SQLite data to `server/mongo_data.json` |
| `npm run db:import` | Restore `server/mongo_data.json` into `server/devpilot_ai.sqlite` |

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8 (route-level `React.lazy` splitting), Tailwind CSS 4, React Query 5, Zustand 5, `@dnd-kit`, Excalidraw, Recharts |
| **Backend** | Node.js, Express 5, Socket.IO 4, JWT, Passport.js (Google OAuth), `bcryptjs`, Helmet, Rate Limit |
| **Database** | Unified SQLite via Sequelize (`server/devpilot_ai.sqlite`) with SQL `WHERE` pushdown adapter |
| **AI Engine** | Python 3.11+, FastAPI, Uvicorn, LangChain, LangChain-OpenAI, Google Gemini (`gemini-2.5-flash`) |
| **Dev Tooling** | `concurrently`, `nodemon`, ESLint 10 |

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:10b981,50:059669,100:0b0d0e&height=110&section=footer" width="100%" alt="DevPilot AI Footer" />

**Built with precision — Obsidian-Slate UI, Unified SQLite, and Gemini 2.5 Flash.**

</div>
