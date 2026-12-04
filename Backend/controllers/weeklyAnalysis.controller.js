const User = require("../models/user.model");
const Activity = require("../models/activity.model");
const QuizAttempt = require("../models/quizAttempt.model");
const WeeklySnapshot = require(
  "../models/weeklyAnalysis.model"
);

const {
  generateWeeklyAnalysis: generateWeeklyAnalysisWithAI,
} = require("../services/ai.service");

const getLatestWeeklyAnalysis = async (req, res) => {
  try {
    const snapshot = await WeeklySnapshot.findOne({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: snapshot,
    });
  } catch (error) {
    console.error("Get Weekly Analysis Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch weekly analysis",
    });
  }
};

const generateWeeklyAnalysis = async (req, res) => {
  try {
    const userId = req.user.id;

    // ==========================================
    // 1. USER
    // ==========================================

    const user = await User.findById(userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ==========================================
    // 2. CURRENT WEEK
    // ==========================================

    const now = new Date();

    const weekStart = new Date(now);
    weekStart.setDate(
      now.getDate() - now.getDay()
    );
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(now);
    weekEnd.setHours(23, 59, 59, 999);

    // ==========================================
    // 3. ACTIVITIES
    // ==========================================

    const activities = await Activity.find({
      user: userId,
      date: {
        $gte: weekStart,
        $lte: weekEnd,
      },
    }).sort({
      date: -1,
    });

    // ==========================================
    // 4. QUIZ ATTEMPTS
    // ==========================================

    const quizAttempts = await QuizAttempt.find({
      user: userId,
      createdAt: {
        $gte: weekStart,
        $lte: weekEnd,
      },
    }).sort({
      createdAt: -1,
    });

    // ==========================================
    // 5. CALCULATE BASIC STATS
    // ==========================================

    const totalStudyMinutes = activities.reduce(
      (total, activity) => {
        return total + activity.duration;
      },
      0
    );

    const completedAttempts =
      quizAttempts.filter(
        (attempt) => attempt.status === "completed"
      );

    let averageScore = 0;

    if (completedAttempts.length > 0) {
      const totalScore =
        completedAttempts.reduce(
          (total, attempt) => {
            return total + attempt.score;
          },
          0
        );

      averageScore = Math.round(
        totalScore / completedAttempts.length
      );
    }

    // ==========================================
    // 6. GEMINI ANALYSIS
    // ==========================================

    const analysis = await generateWeeklyAnalysisWithAI({
      profile: user.learningProfile,
      activities,
      quizAttempts: completedAttempts,
    });

    // ==========================================
    // 7. SAVE SNAPSHOT
    // ==========================================

    const snapshot = await WeeklySnapshot.create({
      user: userId,
      weekStart,
      weekEnd,

      summary: analysis.summary,
      strengths: analysis.strengths,
      weaknesses: analysis.weaknesses,
      recommendations: analysis.recommendations,
      focusTopics: analysis.focusTopics,

      totalStudyMinutes,
      totalActivities: activities.length,
      totalQuizAttempts: completedAttempts.length,
      averageScore,
    });

    // ==========================================
    // 8. RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      message: "Weekly analysis generated successfully",
      data: snapshot,
    });

  } catch (error) {
    console.error(
      "Weekly Analysis Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to generate weekly analysis",
      error: error.message,
    });
  }
};

module.exports = {
  getLatestWeeklyAnalysis,
  generateWeeklyAnalysis,
};