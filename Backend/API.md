# LearnIQ Backend API Testing Guide

Base URL: `http://localhost:3000`

This document covers all currently mounted API endpoints.

## Setup

From `Backend`:

```bash
npm install
npm run dev
```

Required `.env` values:

```env
MONGO_URI=mongodb://127.0.0.1:27017/learnIQ
JWT_SECRET=replace_with_a_long_secret
GEMINI_API_KEY=replace_with_your_gemini_key
```

MongoDB must be running. Assessment, weekly analysis, and learning-plan APIs also require Gemini.

## Authentication

JWT authentication uses an HTTP-only cookie named `token`. Register or login first. Postman should keep cookie handling enabled. With cURL, use `-c cookies.txt` to save cookies and `-b cookies.txt` for protected requests.

The frontend must send cookies with `credentials: "include"`.

## Deployment

- Frontend: `https://learniq-frontend-three.vercel.app`
- Backend API: `https://learniq-edhg.onrender.com/api`
- Set `FRONTEND_URL=https://learniq-frontend-three.vercel.app` and
  `NODE_ENV=production` in the Render environment. The server listens on
  Render's `PORT` automatically.
- The frontend uses the deployed API by default in production. To override it,
  set the Vercel environment variable `VITE_API_URL` to the backend API URL,
  including `/api`.

Recommended order: register, login, profile, activity, assessment, quiz attempt, dashboard, weekly analysis, learning plan, logout.

## Authentication APIs

### Register

`POST /api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

Returns `201`. Errors: `400` missing fields or password shorter than 6 characters, `409` duplicate email.

```bash
curl -i -c cookies.txt -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"secret123\"}"
```

### Login

`POST /api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

Returns `200`. Errors: `400` missing fields, `401` invalid credentials, `403` inactive account.

```bash
curl -i -c cookies.txt -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"john@example.com\",\"password\":\"secret123\"}"
```

### Current user

`GET /api/auth/me` requires the cookie. Returns `200`; no/invalid cookie returns `401`.

```bash
curl -i -b cookies.txt http://localhost:3000/api/auth/me
```

### Logout

`POST /api/auth/logout` requires the cookie and returns `200` after clearing it.

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/auth/logout
```

## User profile APIs

### Get profile

`GET /api/users/profile` returns `200` with `{ "success": true, "data": USER }`.

### Update profile

`PUT /api/users/profile`

All fields are optional:

```json
{
  "name": "John Updated",
  "skillLevel": "intermediate",
  "interests": ["JavaScript", "Databases"],
  "goal": "Become a backend developer",
  "language": "English",
  "dailyStudyTime": 60
}
```

Returns `200`; missing user returns `404`.

## Activity APIs

### Create activity

`POST /api/activities`

```json
{
  "type": "study",
  "title": "Learn Express routing",
  "description": "Practiced route handlers",
  "duration": 45,
  "date": "2026-09-21T10:00:00.000Z"
}
```

`type`, `title`, and `duration` are required. Returns `201`.

### List activities

`GET /api/activities` returns `200` with `{ "success": true, "count": NUMBER, "data": [] }`.

### Get activity

`GET /api/activities/:id` returns `200`; missing activity returns `404`.

### Update activity

`PUT /api/activities/:id`

```json
{
  "type": "study",
  "title": "Complete Express routing",
  "description": "Finished route handler practice",
  "duration": 60,
  "date": "2026-09-21T10:00:00.000Z"
}
```

Returns `200`; missing activity returns `404`.

### Delete activity

`DELETE /api/activities/:id` returns `200`; missing activity returns `404`.

## Assessment APIs

### Create AI assessment

`POST /api/assessments`

```json
{
  "topic": "JavaScript arrays",
  "type": "quiz",
  "totalQuestions": 5
}
```

`topic` and `totalQuestions` are required. `totalQuestions` must be 1-20. Gemini generates and stores the questions. Returns `201`; invalid input returns `400`; AI/server failure returns `500`.

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/assessments ^
  -H "Content-Type: application/json" ^
  -d "{\"topic\":\"JavaScript arrays\",\"type\":\"quiz\",\"totalQuestions\":5}"
```

Save `data._id` as `ASSESSMENT_ID`.

### List assessments

`GET /api/assessments` returns `200` with `{ "success": true, "count": NUMBER, "data": [] }`.

### Get assessment

`GET /api/assessments/:id` returns `200`; missing assessment returns `404`.

### Submit assessment directly

`PUT /api/assessments/:id/submit`

```json
{
  "correctAnswers": 4,
  "wrongAnswers": 1
}
```

Returns `200`; missing values return `400`; missing assessment returns `404`.

## Quiz attempt APIs

### Start attempt

`POST /api/quiz-attempts`

```json
{
  "assessmentId": "ASSESSMENT_ID"
}
```

Returns `201`. Missing/invalid ID returns `400`; another user's assessment returns `404`.

Save `data._id` as `ATTEMPT_ID`.

### Get attempt

`GET /api/quiz-attempts/:id` returns `data.attempt` and `data.assessment`. Correct answers are removed from the assessment. Invalid ID returns `400`; missing attempt returns `404`.

### Submit attempt

`PUT /api/quiz-attempts/:id/submit`

Use question IDs from `data.assessment.questions`:

```json
{
  "answers": [
    {
      "questionId": "QUESTION_ID_1",
      "answer": "Option 1"
    },
    {
      "questionId": "QUESTION_ID_2",
      "answer": "Option 3"
    }
  ]
}
```

Returns `200`. Invalid attempt ID, non-array answers, or repeated submission returns `400`; missing attempt/assessment returns `404`.

## Dashboard

`GET /api/dashboard`

Returns `200` with `data.user`, `data.stats`, `data.recentActivities`, and `data.recentAssessments`.

```bash
curl -i -b cookies.txt http://localhost:3000/api/dashboard
```

## Weekly analysis

`GET /api/weekly-analysis`

Reads the current user's profile, this week's activities, and completed quiz attempts, then calls Gemini and saves a snapshot. Returns `200` with summary, strengths, weaknesses, recommendations, focus topics, and calculated totals. User not found returns `404`; AI/server failure returns `500`.

## Learning plan

`POST /api/learning-plans`

No request body is required. A weekly analysis must exist first. Gemini generates and saves the plan. Returns `201`; missing weekly analysis returns `404` with `Please generate weekly analysis first`; AI/server failure returns `500`.

```bash
curl -i -b cookies.txt -X POST http://localhost:3000/api/learning-plans
```

## Negative testing checklist

| Test | Expected result |
| --- | --- |
| Remove the `token` cookie | `401` |
| Send malformed JSON | `400` parser error |
| Omit required body fields | `400` |
| Use a malformed ID on quiz-attempt endpoints | `400` |
| Use another user's resource ID | `404` |
| Submit a completed quiz twice | `400` |
| Set `totalQuestions` above 20 | `400` |
| Generate a learning plan before weekly analysis | `404` |

## Postman variables

```text
baseUrl = http://localhost:3000
assessmentId = returned assessment ID
attemptId = returned attempt ID
questionId = returned question ID
```

Use `{{baseUrl}}` in URLs. Run register/login first so Postman stores the `token` cookie. The backend does not read JWTs from a request body or URL.















postman  api testing

AUTH
├── POST /api/auth/register
├── POST /api/auth/login
├── POST /api/auth/logout
└── GET  /api/auth/me

USER
├── GET /api/users/profile
└── PUT /api/users/profile

ACTIVITY
├── POST   /api/activities
├── GET    /api/activities
├── GET    /api/activities/:id
├── PUT    /api/activities/:id
└── DELETE /api/activities/:id

ASSESSMENT
├── POST /api/assessments
├── GET  /api/assessments
└── GET  /api/assessments/:id

QUIZ
├── POST /api/quiz-attempts
├── GET  /api/quiz-attempts/:id
└── PUT  /api/quiz-attempts/:id/submit

AI
├── GET  /api/weekly-analysis
└── POST /api/learning-plans