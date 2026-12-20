# MockMate — Mock Interview Practice App

MockMate is a MERN-stack interview-practice app for students and job seekers. It includes role-based questions, timed practice, answer saving, a five-part self-review rubric, session history, and progress analytics. Scores represent **the user's self-assessment**; the app does not objectively grade answers or use AI.

## Features

- Dashboard with live database-backed session stats and score trend
- Interview setup for Frontend, Backend, Full-Stack, and HR roles
- Easy, Medium, Hard; 5/10/15 question choices; 1/2/3 minutes per question
- MongoDB question bank with role, difficulty, and topic filters
- Countdown timer, pause/resume/reset, saved answer navigation, and early exit confirmation
- Five-criterion review rubric (each 1–5), notes, rule-based reflection prompts
- Results, progress charts, saved history, and session detail view
- Responsive sidebar/navigation, empty/loading/error states
- Safe `.env.example` files and idempotent question seeding

## Stack and architecture

- Frontend: React 18, Vite, React Router, Axios, Lucide React, Recharts, CSS
- Backend: Node.js, Express, Mongoose, MongoDB
- Frontend calls `/api/*` endpoints; Express validates input and persists question/session data in MongoDB.
- The demo has **no authentication**. It is a single-user/local demo and does not isolate data between users. Do not deploy publicly without authentication and authorization.

## Folder structure

```text
mockmate/
├── frontend/                 # React + Vite app
│   ├── src/components/       # Layout, stats, notices, loading state
│   ├── src/pages/            # Dashboard, setup, interview, results, etc.
│   ├── src/services/api.js   # Axios client and API functions
│   ├── src/utils/scoring.js  # Shared score and feedback logic
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── controllers/          # Question/session API logic
│   ├── middleware/           # Error handling
│   ├── models/               # Mongoose models
│   ├── routes/               # REST endpoints
│   ├── seed/seedQuestions.js
│   ├── .env.example
│   └── server.js
└── README.md
```

## Requirements

- Node.js 18 or newer and npm
- MongoDB local service or a MongoDB Atlas cluster

## Setup

### 1. Configure MongoDB

For local MongoDB, use `mongodb://127.0.0.1:27017/mockmate`. For Atlas, create a database user, allow your development IP in Network Access, and copy the connection string from Atlas. Replace the password placeholder in your local environment file; never commit real credentials.

### 2. Configure and install backend

From the project root:

```bash
cd backend
cp .env.example .env
# Windows PowerShell alternative: Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGODB_URI`. Then run:

```bash
npm install
npm run seed
npm run dev
```

The API runs at `http://localhost:5000`. Keep this terminal open.

### 3. Configure and start frontend

Open a **second terminal** from the project root:

```bash
cd frontend
cp .env.example .env
# Windows PowerShell alternative: Copy-Item .env.example .env
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

### Optional root install

You can install the root helper and use `npm run install:all` then `npm run dev` from the root. For first-time setup, the separate commands above are easier to troubleshoot.

## REST API

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API/database status |
| GET | `/questions?role=frontend&difficulty=easy&category=React` | List/filter questions |
| GET | `/questions/:id` | Get a question (reference points are not exposed) |
| POST | `/questions` | Create a question for local development; protect before public deployment |
| POST | `/sessions` | Create session from question IDs |
| GET | `/sessions?role=frontend` | List sessions, newest first |
| GET | `/sessions/:id` | Get saved session details |
| PATCH | `/sessions/:id/answers/:questionId` | Save answer and time spent |
| PATCH | `/sessions/:id/reviews/:questionId` | Save five ratings and notes |
| PATCH | `/sessions/:id/complete` | Mark session completed |
| GET | `/sessions/stats` | Calculated session and skill statistics |

The API returns JSON with `success` and resource fields. Validation errors use 4xx status codes; unexpected errors use 500. This demo does not include authentication, per-user ownership, or production rate limiting.

## Data model

- **Question**: role, question text, category, difficulty, time limit, optional reference points, unique seed key, timestamps.
- **Session**: role, difficulty, status, question snapshots, answers, time spent, five self-review ratings, notes, started/completed timestamps.
- Question snapshots preserve the text/category as they were when a session started.
- Overall session percentage is the average percentage of questions with all five valid ratings. Unreviewed questions are not treated as zero.

## Seed data

`npm run seed` from `backend/` inserts sample questions for all four roles and all difficulty levels. The seed uses a unique `seedKey` and `$setOnInsert`, so repeated runs do not duplicate the seeded questions.

## Testing checklist

- [ ] `GET /api/health` reports API status and database connection.
- [ ] `GET /api/questions?role=frontend&difficulty=easy` returns filtered questions.
- [ ] Start an interview; confirm the session appears in MongoDB and history.
- [ ] Write an answer, navigate back/forward, and verify it remains.
- [ ] Submit all five review ratings (1–5); verify a 20/25 rating shows 80%.
- [ ] Complete a session; confirm status and completed date are saved.
- [ ] Refresh the browser; history and progress still load from the API.
- [ ] Try invalid ratings and invalid IDs with Postman; confirm helpful 4xx errors.
- [ ] Run `npm run build` in `frontend/`.

**Verification note:** the project files were generated as a runnable implementation. You must run the install, MongoDB seed, and browser/API checks in your own environment; do not treat this README checklist as evidence those runtime tests have already passed.

## Troubleshooting

- **Missing package.json**: run `npm install` from `frontend/` or `backend/`, not an unrelated parent folder.
- **Port in use**: stop the process using port 5000/5173 or change `PORT`/Vite port.
- **MongoDB connection failure**: verify MongoDB is running, URI/database user/password are correct, and Atlas IP access is configured.
- **CORS error**: set `CLIENT_ORIGIN=http://localhost:5173` in `backend/.env`, restart backend, and check `VITE_API_URL` in `frontend/.env`.
- **API unavailable**: open `http://localhost:5000/api/health`; make sure the backend terminal is running.
- **No questions available**: start MongoDB and run `npm run seed` from `backend/`.
- **Charts show empty state**: charts require saved sessions with reviewed questions.
- **npm install fails**: check internet connectivity and Node/npm versions (`node -v`, `npm -v`), then retry `npm install` in the relevant folder.

## College presentation

1. Open dashboard and explain the role-based practice workflow.
2. Select Frontend Developer, Medium, 5 questions, 1 minute each.
3. Start the interview and answer a JavaScript/React question.
4. Save and move between questions to demonstrate answer persistence.
5. Review answers using the five-criterion rubric and add a note.
6. Complete the session and explain the self-assessment score.
7. Return to dashboard/history/progress to show saved data and charts.
8. Explain architecture: React → Axios → Express REST API → Mongoose → MongoDB.

## Likely viva questions

**Why MongoDB?** Session answers and review data are naturally document-shaped; Mongoose adds schema validation.

**Why use a question snapshot?** Existing sessions should still show the exact question asked even if the question bank changes later.

**How is the score calculated?** Five ratings from 1–5 sum to 25; each reviewed question is converted to a percentage, and the session score averages fully reviewed questions.

**Is the score AI-generated?** No. It is a self-assessment and the feedback is rule-based.

**Why validate on the backend if React validates too?** Client validation helps usability, but backend validation is authoritative because requests can bypass the UI.

**What would you improve next?** Authentication and session ownership, automated tests, secure admin access for question creation, AI/voice features as optional services, and deployment hardening.

## Limitations and future scope

- No authentication: this is a single-user demo; all sessions in the connected database are visible to anyone using the API.
- No objective answer grading or AI integration.
- No production deployment hardening, automated test suite, or admin authorization for question creation.
- Future: secure authentication, company-specific question sets, voice practice, AI-assisted feedback, and personalized preparation plans.
