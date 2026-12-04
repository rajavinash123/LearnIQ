<div align="center">
  <img src="Frontend/src/assets/learniqlogo.png" alt="LearnIQ" width="220" />

  <h1>LearnIQ</h1>
  <p><strong>Personalized learning, guided by your progress.</strong></p>

  <p>
    <a href="https://learniq-frontend-three.vercel.app/">Open LearnIQ</a>
    ·
    <a href="Backend/API.md">API documentation</a>
  </p>
</div>

LearnIQ is a full-stack learning platform that helps learners understand what
to study next. Track learning activity, take assessments, review progress, and
get AI-generated weekly insights and study plans tailored to your performance.

## Live applications

| Service | URL |
| --- | --- |
| LearnIQ frontend | [learniq-frontend-three.vercel.app](https://learniq-frontend-three.vercel.app/) |
| Backend API | [learniq-edhg.onrender.com](https://learniq-edhg.onrender.com/) |

## Features

- Account registration, login, and cookie-based authentication
- Learning activity tracking and profile management
- AI-generated assessments and quiz attempts
- Dashboard with learning progress and recent activity
- AI-powered weekly analysis, recommendations, and learning plans
- Responsive frontend with protected learner pages

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express, Mongoose, JWT, cookie-parser |
| Database | MongoDB |
| AI | Google Gemini API |
| Hosting | Vercel (frontend), Render (backend) |

## Run locally

### Requirements

- Node.js and npm
- MongoDB connection string
- Google Gemini API key for AI-powered features

### 1. Configure the backend

```powershell
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/learniq
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start the API:

```powershell
npm run dev
```

The backend runs at `http://localhost:3000`.

### 2. Configure the frontend

In a second terminal:

```powershell
cd Frontend
npm install
```

The frontend uses `http://localhost:3000/api` by default during development.
To set it explicitly, create `Frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```powershell
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

## Deployment

### Vercel

Deploy the `Frontend` directory as the project root. The Vercel configuration
includes a single-page-app rewrite for client-side routes. If you want to set
the API URL explicitly, add this environment variable:

```env
VITE_API_URL=https://learniq-edhg.onrender.com/api
```

Build command: `npm run build`  
Output directory: `dist`

### Render

Deploy the `Backend` directory with `npm install` as the build command and
`npm start` as the start command. Configure these environment variables in
Render:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=https://learniq-frontend-three.vercel.app
NODE_ENV=production
```

Render provides the `PORT` value automatically. Do not commit `.env` files or
secret values to the repository.

## API documentation

See [`Backend/API.md`](Backend/API.md) for the API endpoint reference, example
requests, authentication details, and testing guidance.

## Project structure

```text
LearnIQ/
├── Backend/       # Express API, MongoDB models, authentication, and AI services
├── Frontend/      # React application
└── README.md
```

## Available scripts

| Directory | Command | Description |
| --- | --- | --- |
| `Backend` | `npm start` | Start the API server |
| `Backend` | `npm run dev` | Start the API with Nodemon |
| `Frontend` | `npm run dev` | Start the Vite development server |
| `Frontend` | `npm run build` | Create a production frontend build |
| `Frontend` | `npm run lint` | Run ESLint |
