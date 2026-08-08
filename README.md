<div align="center">

# 🔬 IntentScope

**Intent-driven adaptive scoping for LLM APIs.**

Route, throttle, and observe every AI request with a single intelligent gateway.

![Python](https://img.shields.io/badge/Python-3.12-blue?style=flat-square&logo=python)
![Go](https://img.shields.io/badge/Go-1.22-00ADD8?style=flat-square&logo=go)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

</div>

---

## ✨ What is IntentScope?

IntentScope is a **smart API gateway** that sits between your developers and LLM providers (Groq, Mistral, Ollama, etc.). It automatically:

- 🧠 **Analyzes intent** — classifies every prompt before forwarding it
- 🚦 **Routes intelligently** — picks the cheapest or strongest model based on task complexity
- 💰 **Enforces budgets** — hard token limits per API key, no surprise bills
- 🔑 **Manages access** — virtual API keys with expiry, revocation, and rotation
- 📊 **Tracks everything** — full observability dashboard with usage analytics

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│           Next.js Frontend (port 3000)              │
│   Dashboard │ API Keys │ Playground │ Analytics     │
└──────────────────────┬──────────────────────────────┘
                       │ Clerk JWT
┌──────────────────────▼──────────────────────────────┐
│           FastAPI Gateway (port 8000)               │
│  Auth → Intent Analysis → Budget → Model Router     │
└────────┬─────────────────────────┬──────────────────┘
         │                         │
    ┌────▼────┐           ┌────────▼──────────────┐
    │ Postgres │           │ Groq / Mistral / Ollama│
    │  (5434)  │           │     LLM Providers      │
    └────▲────┘           └───────────────────────┘
         │
    ┌────┴─────────┐
    │ Go Validator  │
    │   (port 8081) │
    └──────────────┘
```

| Service | Stack | Port |
|---------|-------|------|
| **Frontend** | Next.js 15, React 19, Tailwind CSS 4, Recharts, Clerk | `3000` |
| **API Gateway** | FastAPI, LiteLLM, SQLAlchemy (async), Alembic | `8000` |
| **Token Validator** | Go, pgx connection pool | `8081` |
| **Database** | PostgreSQL 15 | `5434` |
| **Local LLM** | Ollama (llama3.2) | `11434` |

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- [Docker Desktop](https://docs.docker.com/get-docker/) & Docker Compose
- [Node.js](https://nodejs.org/) ≥ 20
- [Python](https://www.python.org/) ≥ 3.11
- [Go](https://go.dev/) ≥ 1.22
- [Clerk](https://dashboard.clerk.com) account (free tier works)
- [Groq](https://console.groq.com) API key (free) **or** Mistral AI **or** Ollama for local LLM

### 1️⃣ Clone & Configure

```bash
git clone https://github.com/<your-org>/intent-scope.git
cd intent-scope

cp .env.example .env
# Fill in your real keys in .env
```

### 2️⃣ Start Infrastructure

```bash
docker compose up -d
```

This starts **PostgreSQL** (port 5434) and **Ollama** (port 11434).

```bash
# Pull a local LLM model (optional, ~2GB)
docker exec intentscope-ollama ollama pull llama3.2
```

### 3️⃣ Run Database Migrations

```bash
cd backend-python
pip install -r requirements.txt
alembic upgrade head
```

### 4️⃣ Start the API Gateway

```bash
uvicorn app.main:app --reload --port 8000
```

Verify: [http://localhost:8000/health](http://localhost:8000/health) → `{"status":"healthy","db":"connected"}`

API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### 5️⃣ Start the Token Validator (Go)

```bash
cd backend-go
go run main.go
```

### 6️⃣ Start the Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_API_URL=http://localhost:8000
```

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → Sign in → Dashboard

---

## 🐳 Deploy with Docker (Production)

Build and run all services with a single command:

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

This builds and starts all 5 containers:

| Container | Image | Port |
|-----------|-------|------|
| `intentscope-postgres` | postgres:15 | 5434 |
| `intentscope-ollama` | ollama/ollama | 11434 |
| `intentscope-api` | ./backend-python | 8000 |
| `intentscope-validator` | ./backend-go | 8081 |
| `intentscope-frontend` | ./frontend | 3000 |

---

## 📁 Project Structure

```
intent-scope/
├── frontend/                   # Next.js 15 dashboard
│   ├── src/
│   │   ├── app/dashboard/      # Dashboard pages (overview, keys, playground, usage, settings)
│   │   ├── components/         # Shared UI components (Sidebar)
│   │   └── lib/api.ts          # API client with Clerk JWT
│   ├── Dockerfile
│   └── package.json
│
├── backend-python/             # FastAPI intelligent gateway
│   ├── app/
│   │   ├── core/               # Auth (Clerk JWT), database, security
│   │   ├── models/             # SQLAlchemy ORM (User, VirtualKey, RequestLog)
│   │   ├── routers/            # REST endpoints (proxy, keys, analytics, settings)
│   │   ├── schemas/            # Pydantic validation
│   │   └── services/           # Intent analysis, budget, model routing
│   ├── migrations/             # Alembic DB migrations
│   ├── Dockerfile
│   └── requirements.txt
│
├── backend-go/                 # High-performance token validator
│   ├── main.go                 # /validate endpoint with pgx
│   ├── Dockerfile
│   └── go.mod
│
├── docker-compose.yml          # Dev infrastructure (Postgres + Ollama)
├── docker-compose.prod.yml     # Full production stack (all 5 services)
├── .env.example
└── README.md
```

---

## 🔐 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `CLERK_SECRET_KEY` | ✅ | Clerk backend secret key |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk frontend publishable key |
| `GROQ_API_KEY` | ⭐ | Groq API key — free, ultra-fast LLM inference (**recommended**) |
| `MISTRAL_API_KEY` | ⚡ | Mistral AI API key (fallback if Groq not set) |
| `OLLAMA_URL` | ⚡ | Ollama endpoint, local only (default: `http://localhost:11434`) |
| `NEXT_PUBLIC_API_URL` | ⚡ | Backend URL for frontend (default: `http://localhost:8000`) |

### LLM Provider Priority

The gateway auto-detects which provider to use based on available API keys:

| Priority | Provider | Cost | Setup | Best For |
|----------|----------|------|-------|----------|
| 1️⃣ | **Groq** | **Free** | Get key at [console.groq.com](https://console.groq.com) | Production — fast & free |
| 2️⃣ | **Mistral AI** | Pay-per-token | Get key at [console.mistral.ai](https://console.mistral.ai) | Higher quality responses |
| 3️⃣ | **Ollama** | Completely free | Run `docker exec intentscope-ollama ollama pull llama3.2` | Local development only |

### Model Routing Logic

| Task Type | Groq Model | Mistral Model |
|-----------|-----------|---------------|
| Light (QA, summarization, creative) | `llama-3.1-8b-instant` | `mistral-small-latest` |
| Heavy (code gen, analysis, high-risk) | `llama-3.3-70b-versatile` | `mistral-large-latest` |

---

## 🧪 API Endpoints

### Gateway Proxy
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/v1/chat/completions` | Virtual Key | Smart proxy with intent analysis |

### Key Management
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/keys` | Clerk JWT | Create a new virtual API key |
| `GET` | `/keys` | Clerk JWT | List all keys |
| `DELETE` | `/keys/{id}` | Clerk JWT | Revoke a key |
| `POST` | `/keys/{id}/rotate` | Clerk JWT | Rotate a key |

### Analytics
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/analytics/overview` | Clerk JWT | Dashboard stats |
| `GET` | `/analytics/usage` | Clerk JWT | Daily token usage time-series |
| `GET` | `/analytics/requests` | Clerk JWT | Recent request logs |
| `GET` | `/analytics/intent-breakdown` | Clerk JWT | Intent category distribution |

### Settings
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/settings` | Clerk JWT | Get user preferences |
| `PUT` | `/settings` | Clerk JWT | Update preferences |

### Health & Validation
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | API gateway health check |
| `GET` | `:8081/validate` | Go fast-path token validation |

---

## 🛣️ Roadmap

- [x] Database schema & migrations (Alembic)
- [x] Clerk JWT authentication
- [x] Virtual API key CRUD
- [x] Intent analysis with Mistral AI
- [x] Smart proxy with budget enforcement
- [x] Dynamic model routing (Groq → Mistral → Ollama)
- [x] Analytics API
- [x] Next.js dashboard (Overview, Keys, Playground, Usage, Settings)
- [x] Go token validator
- [x] Docker deployment setup
- [x] Recharts integration for usage graphs

<div align="center">
  <sub>Built with ❤️ by Pritam Priyabrata Palai</sub>
</div>
