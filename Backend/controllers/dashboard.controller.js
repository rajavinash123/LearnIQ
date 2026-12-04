const User = require("../models/user.model");
const Activity = require("../models/activity.model");
const Assessment = require("../models/assessment.model");
const QuizAttempt = require("../models/quizAttempt.model");
const LearningPlan = require("../models/learningPlan.model");
const WeeklySnapshot = require("../models/weeklyAnalysis.model");

const toDayKey = (date) => new Date(date).toISOString().slice(0, 10);

const getActivityInsights = (activities) => {
  const byDay = new Map();

  activities.forEach((activity) => {
    const key = toDayKey(activity.date || activity.createdAt);
    const current = byDay.get(key) || { count: 0, minutes: 0 };
    byDay.set(key, {
      count: current.count + 1,
      minutes: current.minutes + activity.duration,
    });
  });

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const heatmap = [];

  for (let offset = 364; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() - offset);
    const key = date.toISOString().slice(0, 10);
    const day = byDay.get(key) || { count: 0, minutes: 0 };
    heatmap.push({ date: key, count: day.count, minutes: day.minutes });
  }

  const activeDays = [...byDay.keys()].sort();
  let longestStreak = 0;
  let runningStreak = 0;
  let previousDate = null;

  activeDays.forEach((key) => {
    const date = new Date(`${key}T00:00:00.000Z`);
    const isNextDay = previousDate && (date - previousDate) === 86400000;
    runningStreak = isNextDay ? runningStreak + 1 : 1;
    longestStreak = Math.max(longestStreak, runningStreak);
    previousDate = date;
  });

  let currentStreak = 0;
  const cursor = new Date(today);
  const todayKey = cursor.toISOString().slice(0, 10);
  const yesterday = new Date(cursor);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const startKey = byDay.has(todayKey) ? todayKey : yesterday.toISOString().slice(0, 10);

  if (byDay.has(startKey)) {
    const streakCursor = new Date(`${startKey}T00:00:00.000Z`);
    while (byDay.has(streakCursor.toISOString().slice(0, 10))) {
      currentStreak += 1;
      streakCursor.setUTCDate(streakCursor.getUTCDate() - 1);
    }
  }

  return { heatmap, currentStreak, longestStreak };
};

const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // ==========================================
    // 1. USER PROFILE
    // ==========================================

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ==========================================
    // 2. ACTIVITIES
    // ==========================================

    const activities = await Activity.find({
      user: userId,
    }).sort({
      date: -1,
    });

    // Total study time
    const totalStudyMinutes = activities.reduce(
      (total, activity) => {
        return total + activity.duration;
      },
      0
    );
    const activityInsights = getActivityInsights(activities);

    // ==========================================
    // 3. ASSESSMENTS
    // ==========================================

    const assessments = await Assessment.find({
      user: userId,
    }).sort({
      createdAt: -1,
    });

    const completedAssessments = assessments.filter(
      (assessment) => assessment.status === "completed"
    );

    // ==========================================
    // 4. QUIZ ATTEMPTS
    // ==========================================

    const quizAttempts = await QuizAttempt.find({
      user: userId,
    }).sort({
      createdAt: -1,
    });

    const completedQuizAttempts = quizAttempts.filter(
      (attempt) => attempt.status === "completed"
    );

    const learningPlan = await LearningPlan.findOne({
      user: userId,
      status: "active",
    }).sort({ createdAt: -1 });

    const weeklyAnalysis = await WeeklySnapshot.findOne({
      user: userId,
    }).sort({ createdAt: -1 });

    // ==========================================
    // 5. AVERAGE SCORE
    // ==========================================

    let averageScore = 0;

    if (completedQuizAttempts.length > 0) {
      const totalScore = completedQuizAttempts.reduce(
        (total, attempt) => {
          return total + attempt.score;
        },
        0
      );

      averageScore = Math.round(
        totalScore / completedQuizAttempts.length
      );
    }

    // ==========================================
    // 6. RECENT ACTIVITIES
    // ==========================================

    const recentActivities = activities.slice(0, 5);

    // ==========================================
    // 7. RECENT ASSESSMENTS
    // ==========================================

    const recentAssessments = assessments
      .slice(0, 5)
      .map((assessment) => ({
        id: assessment._id,
        topic: assessment.topic,
        type: assessment.type,
        totalQuestions: assessment.totalQuestions,
        status: assessment.status,
        score: assessment.score,
        createdAt: assessment.createdAt,
      }));

    // ==========================================
    // 8. RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      message: "Dashboard fetched successfully",

      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          learningProfile: user.learningProfile,
        },

        stats: {
          totalActivities: activities.length,
          totalStudyMinutes,
          totalAssessments: assessments.length,
          completedAssessments: completedAssessments.length,
          totalQuizAttempts: quizAttempts.length,
          completedQuizAttempts: completedQuizAttempts.length,
          averageScore,
          currentStreak: activityInsights.currentStreak,
          longestStreak: activityInsights.longestStreak,
        },

        recentActivities,

        recentAssessments,

        learningPlan,

        weeklyAnalysis,

        activityHeatmap: activityInsights.heatmap,
      },
    });
  } catch (error) {
    console.error("Get Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};