

> **AI-Powered Software Development & Project Management Platform**
> Built with React 19 + Vite 8, Node.js + Express 5, MongoDB + SQLite, Python FastAPI + LangChain + Groq (Llama 3)





- Node.js 18+
- Python 3.11+
- MongoDB (running locally on port 27017)
- Groq API Key (for the Free AI Engine)

> **No XAMPP or MySQL required!** We recently migrated to SQLite for seamless local authentication out-of-the-box.



```bash

npm run install:all


cd ai-engine
pip install -r requirements.txt
cd ..
```



DevPilot AI uses Groq to run LLaMA 3 instantly and for free.

1. Go to [Groq Console](https:
2. Create a new API Key.



Both `.env` files must be configured:

- `server/.env` — MongoDB URI, JWT Secret, Google OAuth, Email, Backend Port (5000)
- `ai-engine/.env` — Must point to Groq's OpenAI-compatible endpoint:
  ```env
  AI_API_KEY=gsk_your_groq_api_key_here
  AI_MODEL=llama-3.1-8b-instant
  AI_BASE_URL=https:
  ```



DevPilot AI uses **SQLite** for Authentication & Roles, and **MongoDB** for Projects & AI Data.
The SQLite database automatically creates itself (`devpilot_ai.sqlite`) on server startup.

**To load the initial MongoDB project data:**
```bash
cd server
npm run db:import
```
*(This loads all projects, tasks, and conversations from `mongo_data.json` into your local MongoDB. To save new data before committing to GitHub, run `npm run db:export`)*



**Start all 3 services (recommended):**

```bash

cd server && npm run dev


cd ai-engine && python main.py


cd client && npm run dev
```



| Service       | URL                              |
| ------------- | -------------------------------- |
| Frontend      | http:
| Backend API   | http:
| AI Engine     | http:
| Server Health | http:

---



```text
DevpilotAI/
├── client/          
│   ├── src/
│   │   ├── pages/   
│   │   ├── services/
│   │   └── store/   
├── server/          
│   ├── scripts/     
│   ├── src/
│   │   ├── config/  
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/  
│   │   ├── routes/  
│   │   └── sockets/ 
│   └── server.js
├── ai-engine/       
│   ├── main.py      
│   ├── .env         
│   └── requirements.txt
└── database/        
```



| Layer     | Technologies                                                                               |
| --------- | ------------------------------------------------------------------------------------------ |
| Frontend  | React 19, Vite 8, Tailwind CSS 4, Framer Motion, React Query 5, Zustand 5, DnD Kit, Excalidraw |
| Backend   | Node.js, Express 5, Socket.IO 4, JWT, Passport.js                                          |
| Databases | MongoDB (NoSQL) + SQLite via Sequelize (SQL)                                             |
| AI Engine | Python 3.11, FastAPI, LangChain 0.3, LangChain-OpenAI, Groq (LLaMA 3 8B)                 |



- ✅ **Authentication:** JWT + Google OAuth + SQLite Users
- ✅ **Database Sync:** Custom `npm run db:export` & `import` for seamless team data sharing via GitHub
- ✅ **GitHub Integration:** Import existing GitHub repositories directly into DevPilot AI as new projects
- ✅ **Kanban Board:** Interactive Drag & Drop via `@dnd-kit` with dynamic resizing
- ✅ **AI Task Breakdown:** Instantly breaks complex tasks into actionable subtasks via AI
- ✅ **Team Collaboration Workspace:** Complete split-pane workspace with integrated real-time Excalidraw whiteboards
- ✅ **Team Access Control:** Send email invitations, requiring members to officially accept/reject via notifications
- ✅ **Role Management:** Owner, Admin, and Member permissions
- ✅ **Real-time Team Chat:** Dedicated Socket.IO-powered chat rooms per team
- ✅ **Global Notification System:** Real-time bell notifications (invites, mentions, chat updates)
- ✅ **AI Chat Assistant:** Lightning-fast LLaMA 3 integration via Groq for coding help and technical guidance
- ✅ **AI Document Generator:** Generates SRS, PRDs, READMEs natively
- ✅ **AI Sprint Planner:** Auto-analyzes backlog into logical phases
- ✅ **Dual Database Architecture:** High-performance MongoDB vs zero-config structured SQLite
- ✅ Responsive AMOLED / Dark mode design
