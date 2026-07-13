# PARI — Financial Home Assistant

PARI is an AI-powered financial home assistant. It helps a family track income and expenses, see where their money goes, share finances across a household, and get plain-language insights about their spending.

Full details on where things stand, and what's coming next, are in [`docs/Developer_Guide.md`](docs/Developer_Guide.md).

## What's here

- **`backend/`** — FastAPI + SQLAlchemy + SQLite API: authentication (JWT), user profiles, family/household sharing, income and expense tracking, a dashboard summary endpoint, and an AI insights endpoint.
- **`frontend/`** — React + Vite + Tailwind app that talks to the API: login/register, dashboard, income, expenses, AI insights, family, and profile pages.
- **`docs/`** — the project's vision, developer guide, and running development log.

## Quickstart

**Backend**

```bash
cd backend
python -m venv venv
source venv/bin/activate        # or venv\Scripts\activate.bat on Windows
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload
```

**Frontend** (in a second terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:5173. The API docs are at http://127.0.0.1:8000/docs.

See [`docs/Developer_Guide.md`](docs/Developer_Guide.md) for the full setup walkthrough, including how to plug in a Gemini API key for AI-generated insights (it works out of the box without one, using rule-based insights instead).

## Tech stack

Python · FastAPI · SQLAlchemy · SQLite · JWT auth · React · Vite · Tailwind CSS

## License

MIT — see [`LICENSE`](LICENSE).
