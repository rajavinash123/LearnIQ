const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://learniq-frontend-three.vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

// Routes
const authRouter = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const activityRoutes = require("./routes/activity.routes");
const assessmentRoutes = require("./routes/assessment.routes");
const quizAttemptRoutes = require("./routes/quizAttempt.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const weeklyAnalysisRoutes = require(
  "./routes/weeklyAnalysis.routes"
);

const learningPlanRoutes = require(
  "./routes/learningPlan.routes"
);

// Middleware
app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Routes
app.use("/api/auth", authRouter);

app.use("/api/users", userRoutes);

app.use("/api/activities", activityRoutes);
app.use(
  "/api/assessments",
  assessmentRoutes
);
app.use("/api/quiz-attempts", quizAttemptRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use(
  "/api/weekly-analysis",
  weeklyAnalysisRoutes
);
app.use(
  "/api/learning-plans",
  learningPlanRoutes
);
module.exports = app;