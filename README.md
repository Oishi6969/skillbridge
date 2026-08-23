# SkillBridge 🚀

**AI-Powered Freelance Platform** — Built with React, FastAPI, and Claude AI

> A full-stack freelance marketplace where AI matches freelancers to the right jobs and writes winning proposals automatically.

![Tech Stack](https://img.shields.io/badge/Frontend-React%20%2B%20Tailwind-5B8DEF?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Python-4ADE80?style=flat-square)
![AI](https://img.shields.io/badge/AI-Claude%20by%20Anthropic-A78BFA?style=flat-square)
![Database](https://img.shields.io/badge/Database-SQLite%20%2B%20SQLAlchemy-F59E0B?style=flat-square)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Browse Jobs** | Filter freelance projects by category, skill, or keyword |
| 📋 **Post a Job** | Clients can post projects with budget, skills, and duration |
| 🤖 **AI Job Matching** | Enter your skills — Claude AI ranks your top 3 best-fit jobs with explanations |
| ✍️ **AI Proposal Writer** | Paste a job description — get a personalized, compelling proposal in seconds |

---

## 🛠 Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Axios

**Backend**
- Python + FastAPI
- SQLAlchemy + SQLite
- Anthropic Claude API (claude-sonnet-4-6)
- Pydantic v2

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/skillbridge.git
cd skillbridge
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Create your .env file
cp .env.example .env
# Add your Anthropic API key to .env:
# ANTHROPIC_API_KEY=your_key_here

# Start the server
uvicorn main:app --reload
```
Backend runs at: `http://localhost:8000`  
API docs: `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```
Frontend runs at: `http://localhost:5173`

### 4. Seed Sample Data
After starting both servers, the app auto-seeds sample jobs on first load.

Or manually via API:
```bash
curl -X POST http://localhost:8000/api/jobs/seed/init
```

---

## 📁 Project Structure

```
skillbridge/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── database.py          # SQLAlchemy + SQLite setup
│   ├── models.py            # Database models
│   ├── schemas.py           # Pydantic request/response schemas
│   ├── requirements.txt
│   ├── .env.example
│   └── routes/
│       ├── jobs.py          # Job CRUD endpoints
│       └── ai.py            # AI matching + proposal endpoints
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── JobCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── PostJob.jsx
│   │   │   ├── AIMatch.jsx
│   │   │   └── AIProposal.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | List all open jobs (with search/filter) |
| POST | `/api/jobs` | Create a new job |
| GET | `/api/jobs/{id}` | Get job by ID |
| DELETE | `/api/jobs/{id}` | Delete a job |
| POST | `/api/jobs/seed/init` | Seed sample data |
| POST | `/api/ai/match` | AI job matching |
| POST | `/api/ai/proposal` | AI proposal generation |

---

## 💡 How the AI Works

**AI Job Matching** — Sends the freelancer's skills + all open jobs to Claude. Claude analyzes skill overlap, returns top 3 matches with a compatibility score (0–100), reasoning, and skill gap analysis.

**AI Proposal Writer** — Sends the job description + freelancer profile to Claude. Claude generates a personalized 200–280 word proposal optimized to win the client.

---

## 📸 Screenshots

> Add screenshots here after running the app locally

---

## 🔮 Future Improvements

- [ ] User authentication (JWT — client vs freelancer roles)
- [ ] Real-time messaging between client and freelancer
- [ ] Payment integration (Stripe or PromptPay)
- [ ] Freelancer portfolio profiles
- [ ] Email notifications
- [ ] Deploy to Vercel + Railway

---

## 👤 Author

**Teeraphat Ployiam**  
Computer and Communication Engineering  
📧 beemopztv@gmail.com

---

## 📄 License

MIT
