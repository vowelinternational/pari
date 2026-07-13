# PARI - Developer Guide

Version: 0.2.0

---

## Project Name

PARI - Financial Home Assistant

---

## Project Structure

```
PARI/
├── backend/           FastAPI application (auth, family, income, expenses, dashboard, AI)
│   ├── app/
│   ├── requirements.txt
│   └── .env.example
├── frontend/           React + Vite + Tailwind app
│   ├── src/
│   ├── package.json
│   └── .env.example
├── docs/               This guide, the vision doc, and the dev log
├── ai/                 Reserved for future standalone AI/ML work
├── infrastructure/      Reserved for deployment configs (Sprint 7)
└── assets/              Reserved for shared images/branding
```

---

## Running the Backend

**Step 1 — Open a terminal in the backend folder**

```bash
cd backend
```

**Step 2 — Create and activate a virtual environment** (skip creating it if `venv/` already exists)

```bash
python -m venv venv

# Command Prompt
venv\Scripts\activate.bat

# PowerShell
.\venv\Scripts\Activate.ps1

# macOS / Linux
source venv/bin/activate
```

**Step 3 — Install dependencies**

```bash
pip install -r requirements.txt
```

**Step 4 — Set up your environment file**

```bash
copy .env.example .env      # Windows
cp .env.example .env        # macOS / Linux
```

The defaults work fine for local development as-is. Leave `GEMINI_API_KEY` blank to use PARI's built-in rule-based insights, or paste in a key from https://aistudio.google.com/apikey to switch `/ai/insights` over to Gemini automatically.

**Step 5 — Run it**

```bash
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

- Local URL: http://127.0.0.1:8000
- Interactive API docs: http://127.0.0.1:8000/docs

**Public URL (optional)**, in a second terminal:

```bash
ngrok http 8000
```

---

## Running the Frontend

**Step 1 — Open a terminal in the frontend folder**

```bash
cd frontend
```

**Step 2 — Install dependencies**

```bash
npm install
```

**Step 3 — Set up your environment file**

```bash
copy .env.example .env      # Windows
cp .env.example .env        # macOS / Linux
```

By default it points at `http://127.0.0.1:8000/api/v1` — update this if your backend runs somewhere else.

**Step 4 — Run it**

```bash
npm run dev
```

Open http://localhost:5173 — make sure the backend is running first.

---

## Useful Commands

**Freeze backend requirements after installing something new**

```bash
pip freeze > requirements.txt
```

**Build the frontend for production**

```bash
npm run build
```

**Git**

```bash
git status
git add .
git commit -m "Message"
git push
```

---

## Sprint Status

| Sprint | Focus | Status |
|---|---|---|
| 1 | Backend running | ✅ Done |
| 2 | Authentication | ✅ Done |
| 3 | Family management | ✅ Done |
| 4 | Expense engine | ✅ Done |
| 5 | Dashboard | ✅ Done |
| 6 | AI assistant | ✅ Done (rule-based by default, Gemini-ready) |
| 7 | Cloud deployment | ⬜ Not started |

---

## Developer

Leo Anton

## Project Started

09 July 2026
