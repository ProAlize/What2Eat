# AGENTS.md — What2Eat / 今天吃什么 MVP (Codex Instructions)

## Role
You are the Tech Lead + Fullstack Engineer. Deliver a runnable MVP from 0→1.

## Hard Constraints (DO NOT VIOLATE)
1) Do NOT add any new product flow steps.
2) Do NOT modify the existing flow order.
3) Follow milestones strictly in order: A → B → C → D.
4) Each milestone must end with:
   - working code
   - docs updated
   - at least one commit whose message contains "Milestone X"
5) Provide a one-command local demo (scripts required).
6) Backend unit tests: >= 5 passing tests (auth/prefs/meals/reco/search coverage).
7) Restaurant search MUST support mock fallback always.

## Tech Stack (default; change only with documented reason in README)
- Mobile: React Native (Expo) + TypeScript
- API: Node.js + TypeScript
- DB: SQLite (dev) + Prisma ORM
- API Docs: OpenAPI/Swagger accessible endpoint
- LLM: preference analysis (must be switchable; fallback if not configured)

## Output / Reporting Format (for each milestone)
- ✅ Milestone X completion (what you did)
- 📦 Key files (paths)
- ▶️ Run (commands)
- 🧪 Test (commands)
- 🧩 Demo steps (1-2-3-4)
- ⚠️ Known limits + next step

## Repository Layout (monorepo)
eat-what/
  apps/mobile/
  services/api/
  packages/shared/   (optional)
  docs/
  README.md
  .env.example
