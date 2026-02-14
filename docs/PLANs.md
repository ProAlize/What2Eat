# PLANS.md — Execution Plans (Milestones A–D)

> Rule: work milestone-by-milestone. Do not start next milestone until current passes its acceptance criteria.

---

## Milestone A — Repo & Docs Init (Day 0)

### Deliverables
- Monorepo structure:
  eat-what/apps/mobile
  eat-what/services/api
  eat-what/packages/shared (optional)
  eat-what/docs
  eat-what/README.md
  eat-what/.env.example
- ESLint/Prettier/EditorConfig
- README.md (English) sections:
  Overview / Features(MVP+Roadmap) / Architecture / Tech Stack /
  Setup / Env Vars / API Endpoints / Contribution Guidelines

### Acceptance Criteria
- install succeeds: `pnpm install` (or npm)
- README Quick Start boots empty projects (API starts, mobile starts)

### Commit Requirement
- At least one commit with message containing: "Milestone A"

---

## Milestone B — Backend API + DB (Day 1)

### Required Endpoints (do not change paths/methods)
Auth:
- POST /auth/register
- POST /auth/login
- GET /me

Preferences:
- GET /preferences
- PUT /preferences

Restaurants (mock allowed; must fallback):
- GET /restaurants/search?city=&keyword=&radius=&lat=&lng=

Meals:
- POST /meals
- GET /meals?dateRange=

Recommendation:
- GET /recommendations/today
  - returns breakfast/lunch/dinner each top3
  - each item has reason

### DB Schema (suggested; may adjust but keep semantics)
- User(id, email, passwordHash, createdAt)
- Preferences(userId, dietType, allergies, taste, budgetMin, budgetMax, maxDistanceKm, updatedAt)
- Meal(id, userId, restaurantName, itemName, portion, eatenAt, note)
- (optional) RestaurantCache(...)

### Docs
- Swagger/OpenAPI accessible endpoint
- docs/recommendation.md scoring formula + reason rules

### Tests (>= 5)
Cover at least:
- auth
- preferences
- meals
- recommendations
- restaurants search

### Acceptance Criteria
- Swagger accessible
- Script/Postman can run: register→login→set prefs→create meal→get recommendations
- >= 5 unit tests passing

### Commit Requirement
- At least one commit with message containing: "Milestone B"

---

## Milestone C — Mobile Pages (Day 2)

### Required Screens
1) Login/Register
2) Preferences edit/save
3) Search (city/keyword/radius list)
4) Meal log (create + history list)
5) Today recommendations (3 meal cards + placeholder like/dislike buttons)

### Acceptance Criteria
- Runs on simulator/device
- Navigation via bottom tabs or nav
- Real API integration (not static)

### Commit Requirement
- At least one commit with message containing: "Milestone C"

---

## Milestone D — Demo & One-command Start (Day 3)

### Required Files
- docs/DEMO.md (step-by-step demo script)
- one-command start at repo root:
  - pnpm dev (api + mobile)
  OR pnpm dev:api / pnpm dev:mobile
- Mock data if no real restaurant API:
  - services/api/src/mock/restaurants.json

### Acceptance Criteria
- Fresh machine can run from README end-to-end
- DEMO.md steps fully reproducible

### Commit Requirement
- At least one commit with message containing: "Milestone D"
