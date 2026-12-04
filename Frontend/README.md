Backend/
│
├── config/
│   ├── db.js
│   ├── env.js
│   └── ai.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── activity.controller.js
│   ├── assessment.controller.js
│   ├── weeklyAnalysis.controller.js
│   ├── learningPlan.controller.js
│   ├── roadmap.controller.js
│   └── dashboard.controller.js
│
├── models/
│   ├── user.model.js
│   ├── activity.model.js
│   ├── assessment.model.js
│   ├── quizAttempt.model.js
│   ├── weeklySnapshot.model.js
│   ├── learningPlan.model.js
│   ├── roadmap.model.js
│   └── notification.model.js
│
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── activity.routes.js
│   ├── assessment.routes.js
│   ├── weeklyAnalysis.routes.js
│   ├── learningPlan.routes.js
│   ├── roadmap.routes.js
│   └── dashboard.routes.js
│
├── services/
│   ├── auth.service.js
│   ├── user.service.js
│   ├── activity.service.js
│   ├── assessment.service.js
│   ├── quiz.service.js
│   ├── weeklyAnalysis.service.js
│   ├── ai.service.js
│   ├── learningPlan.service.js
│   ├── roadmap.service.js
│   └── dashboard.service.js
│
├── middleware/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   ├── validate.middleware.js
│   └── rateLimit.middleware.js
│
├── validators/
│   ├── auth.validator.js
│   ├── user.validator.js
│   ├── activity.validator.js
│   ├── assessment.validator.js
│   └── learningPlan.validator.js
│
├── utils/
│   ├── jwt.js
│   ├── password.js
│   ├── response.js
│   └── logger.js
│
├── prompts/
│   ├── weeklyAnalysis.prompt.js
│   ├── learningPlan.prompt.js
│   ├── quiz.prompt.js
│   └── roadmap.prompt.js
│
├── jobs/
│   ├── weeklyAnalysis.job.js
│   └── notification.job.js
│
├── constants/
│   ├── roles.js
│   ├── activityTypes.js
│   └── assessmentTypes.js
│
├── app.js
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md




//frontend 
Frontend/
│
├── public/
│   └── icons.svg
│
├── src/
│
│   ├── assets/
│   ├── components/
│   ├── features/
│   │
│   │   ├── auth/
│   │   │   ├── context/
│   │   │   │   └── auth.context.js
│   │   │   │
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.jsx
│   │   │   │
│   │   │   ├── pages/
│   │   │   │   ├── login.jsx
│   │   │   │   ├── register.jsx
│   │   │   │   ├── logout.jsx
│   │   │   │   └── getMe.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── auth.api.js
│   │   │
│   │   │
│   │   ├── profile/
│   │   │   ├── pages/
│   │   │   │   └── profile.jsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── ProfileForm.jsx
│   │   │   │   └── LearningPreferences.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── profile.api.js
│   │   │
│   │   │
│   │   ├── learning/
│   │   │   ├── pages/
│   │   │   │   ├── learning.jsx
│   │   │   │   └── activity.jsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── LearningCard.jsx
│   │   │   │   ├── ActivityCard.jsx
│   │   │   │   └── ProgressBar.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── learning.api.js
│   │   │
│   │   │
│   │   ├── assessment/
│   │   │   ├── pages/
│   │   │   │   ├── assessments.jsx
│   │   │   │   └── quiz.jsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── Question.jsx
│   │   │   │   ├── QuizCard.jsx
│   │   │   │   └── QuizResult.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── assessment.api.js
│   │   │
│   │   │
│   │   ├── weekly-analysis/
│   │   │   ├── pages/
│   │   │   │   └── weeklyAnalysis.jsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── WeeklySummary.jsx
│   │   │   │   ├── Strengths.jsx
│   │   │   │   ├── Weaknesses.jsx
│   │   │   │   └── PerformanceChart.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── weeklyAnalysis.api.js
│   │   │
│   │   │
│   │   ├── ai-plan/
│   │   │   ├── pages/
│   │   │   │   └── learningPlan.jsx
│   │   │   │
│   │   │   ├── components/
│   │   │   │   ├── WeeklyPlan.jsx
│   │   │   │   ├── DailyTask.jsx
│   │   │   │   └── RecommendedTopic.jsx
│   │   │   │
│   │   │   └── services/
│   │   │       └── learningPlan.api.js
│   │   │
│   │   │
│   │   └── roadmap/
│   │       ├── pages/
│   │       │   └── roadmap.jsx
│   │       │
│   │       ├── components/
│   │       │   ├── Roadmap.jsx
│   │       │   ├── RoadmapNode.jsx
│   │       │   └── TopicProgress.jsx
│   │       │
│   │       └── services/
│   │           └── roadmap.api.js
│   │
│   │
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   └── DashboardLayout.jsx
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── hooks/
│   │   └── useApi.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── package.json
└── vite.config.js




auth/
    context/
    hooks/
    pages/
    services/

profile/
    pages/
    components/
    services/

learning/
    pages/
    components/
    services/

assessment/
    pages/
    components/
    services/

weekly-analysis/
    pages/
    components/
    services/

ai-plan/
    pages/
    components/
    services/

roadmap/
    pages/
    components/
    services/