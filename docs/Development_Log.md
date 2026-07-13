# PARI Development Log

---

## Day 1 — 09 July 2026

- Project created
- Git installed
- Node.js installed
- Python installed
- VS Code configured
- GitHub account created
- Virtual environment created
- FastAPI installed
- Backend folder structure created
- First API created
- Backend successfully running
- API documentation working
- Public URL generated using ngrok

---

## Day 2 — 13 July 2026

- Finished Sprint 2 (Authentication): added `/auth/login`, JWT issuance and verification, and a `get_current_user` dependency protecting every route that needs it
- Completed Sprint 3 (Family Management): create-family and join-by-invite-code endpoints, shared visibility of income/expenses across family members
- Completed Sprint 4 (Expense Engine): full income + expense CRUD, category and source lists, ownership checks so only the person who logged a record can edit or delete it
- Completed Sprint 5 (Dashboard): `/dashboard/summary` endpoint aggregating totals, this-month totals, category breakdown, and recent activity
- Completed Sprint 6 (AI Assistant), first pass: `/ai/insights` endpoint with rule-based insights that work with no API key, and a ready-made Gemini integration that activates automatically once `GEMINI_API_KEY` is set in `backend/.env`
- Built the frontend from scratch: React + Vite + Tailwind, with Login/Register, Dashboard, Income, Expenses, AI Insights, Family, and Profile pages, all wired to the backend
- Fixed repo housekeeping: `README.md`, `LICENSE`, and `.gitignore` had accidentally been created as empty folders instead of files — replaced with real files
- Added `requirements.txt` for the backend and verified the full flow (register → login → add income/expenses → dashboard → insights → family) against a live server

---

## Next Goal

Sprint 7 — Cloud Deployment
