const User = require("../models/user.model");
const WeeklySnapshot = require(
  "../models/weeklyAnalysis.model"
);
const LearningPlan = require(
  "../models/learningPlan.model"
);
const Activity = require("../models/activity.model");

const {
  generateLearningPlan,
} = require("../services/ai.service");

const getLatestLearningPlan = async (req, res) => {
  try {
    const learningPlan = await LearningPlan.findOne({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: learningPlan,
    });
  } catch (error) {
    console.error("Get Learning Plan Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch learning plan",
    });
  }
};

const createLearningPlan = async (req, res) => {
  try {
    const userId = req.user.id;

    // ==========================================
    // 1. GET USER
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
    // 2. GET LATEST WEEKLY ANALYSIS
    // ==========================================

    const weeklyAnalysis =
      await WeeklySnapshot.findOne({
        user: userId,
      }).sort({
        createdAt: -1,
      });

    if (!weeklyAnalysis) {
      return res.status(404).json({
        success: false,
        message:
          "Please generate weekly analysis first",
      });
    }

    // ==========================================
    // 3. GENERATE PLAN USING GEMINI
    // ==========================================

    const plan = await generateLearningPlan({
      profile: user.learningProfile,
      weeklyAnalysis,
    });

    // ==========================================
    // 4. CALCULATE END DATE
    // ==========================================

    const startDate = new Date();

    const endDate = new Date(startDate);

    endDate.setDate(
      endDate.getDate() + plan.durationDays - 1
    );

    // ==========================================
    // 5. SAVE PLAN
    // ==========================================

    const learningPlan =
      await LearningPlan.create({
        user: userId,

        title: plan.title,

        goal:
          plan.goal ||
          user.learningProfile.goal,

        durationDays: plan.durationDays,

        dailyStudyTime:
          plan.dailyStudyTime ||
          user.learningProfile.dailyStudyTime,

        focusTopics: plan.focusTopics,

        days: plan.days,

        startDate,

        endDate,

        status: "active",
      });

    await Activity.create({
      user: userId,
      type: "study",
      title: "Created a learning plan",
      description: learningPlan.title,
      duration: 1,
      date: new Date(),
    });

    // ==========================================
    // 6. RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,
      message:
        "Learning plan generated successfully",
      data: learningPlan,
    });

  } catch (error) {
    console.error(
      "Create Learning Plan Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to generate learning plan",
      error: error.message,
    });
  }
};

module.exports = {
  getLatestLearningPlan,
  createLearningPlan,
};