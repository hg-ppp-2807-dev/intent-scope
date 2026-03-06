# IntentScope

> **Intent-driven adaptive scoping for LLM APIs.**
> Route, throttle, and observe every AI request with a single gateway.

---

## Architecture

| Service | Stack | Port |
|---------|-------|------|
| **Frontend** | Next.js 15, React 19, TypeScript, Tailwind CSS, Clerk, Stripe | `3000` |
| **API Gateway** | FastAPI, LiteLLM, Ollama, structlog | `8000` |
| **Token Validator** | Go `net/http` | `8081` |
| **Database** | PostgreSQL 15 | `5432` |
| **Local LLM** | Ollama | `11434` |

## How to run locally

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) & Docker Compose
- [Node.js](https://nodejs.org/) ≥ 20
- [Python](https://www.python.org/) ≥ 3.11
- [Go](https://go.dev/) ≥ 1.22

### 1. Clone & configure environment

```bash
git clone https://github.com/<your-org>/intent-scope.git
cd intent-scope

cp .env.example .env
# Fill in your real keys in .env
```

### 2. Start infrastructure (PostgreSQL + Ollama)

```bash
docker compose up -d
```

Verify PostgreSQL is running:

```bash
psql postgresql://postgres:postgres@localhost:5432/intentscope -c "SELECT 1;"
```

Verify Ollama is running:

```bash
curl http://localhost:11434/api/tags
```

### 3. Start the API Gateway (Python)

```bash
cd backend-python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Test:

```bash
curl http://localhost:8000/health
# → {"status":"healthy","db":"connected"}
```

Open [http://localhost:8000/docs](http://localhost:8000/docs) for Swagger UI.

### 4. Start the Token Validator (Go)

```bash
cd backend-go
go run main.go
```

### 5. Start the Frontend

First, create `frontend/.env.local` with your [Clerk](https://dashboard.clerk.com) keys:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

Then:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Auth flow:** Landing → Sign In / Sign Up → `/dashboard` (protected).

---

## Database

- **Dev:** Dockerised PostgreSQL 15 on port `5432`
- **Prod:** [Neon](https://neon.tech) (same connection string format — swap host only)

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/intentscope
```

## Project structure

```
intent-scope/
├── frontend/                  # Next.js 15 + TypeScript
├── backend-python/            # FastAPI gateway + intent analyzer
├── backend-go/                # Go token validation service
├── postgres/                  # Docker volume (gitignored)
├── .env.example
├── docker-compose.yml
├── README.md
└── .gitignore
```

## License

MIT
