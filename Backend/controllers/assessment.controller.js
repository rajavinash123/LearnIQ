const Assessment = require("../models/assessment.model");
const {
  generateQuizQuestions,
} = require("../services/ai.service");
// ======================================================
// CREATE ASSESSMENT
// POST /api/assessments
// ======================================================

// const createAssessment = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const {
//       topic,
//       type,
//       totalQuestions,
//     } = req.body || {};

//     // Required fields
//     if (!topic || !totalQuestions) {
//       return res.status(400).json({
//         success: false,
//         message: "Topic and totalQuestions are required",
//       });
//     }

    

//     const assessment = await Assessment.create({
//       user: userId,
//       topic,
//       type,
//       totalQuestions,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Assessment created successfully",
//       data: assessment,
//     });
//   } catch (error) {
//     console.error("Create Assessment Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to create assessment",
//       error: error.message,
//     });
//   }
// };
// ======================================================
// CREATE ASSESSMENT
// POST /api/assessments
// ======================================================

const createAssessment = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      topic,
      type,
      totalQuestions,
    } = req.body || {};

    // Required fields
    if (!topic || !totalQuestions) {
      return res.status(400).json({
        success: false,
        message: "Topic and totalQuestions are required",
      });
    }

    // Question limit
    if (totalQuestions < 1 || totalQuestions > 20) {
      return res.status(400).json({
        success: false,
        message: "totalQuestions must be between 1 and 20",
      });
    }

    // ==================================================
    // Generate questions using Gemini
    // ==================================================

    const questions = await generateQuizQuestions(
      topic,
      totalQuestions
    );

    // Check AI response
    if (
      !questions ||
      !Array.isArray(questions) ||
      questions.length === 0
    ) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate quiz questions",
      });
    }

    // ==================================================
    // Save assessment + AI generated questions
    // ==================================================

    const assessment = await Assessment.create({
      user: userId,
      topic,
      type: type || "quiz",
      totalQuestions: questions.length,
      questions,
    });

    return res.status(201).json({
      success: true,
      message: "Assessment created successfully",
      data: assessment,
    });
  } catch (error) {
    console.error("Create Assessment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create assessment",
      error: error.message,
    });
  }
};

// ======================================================
// GET ALL ASSESSMENTS
// GET /api/assessments
// ======================================================

const getAssessments = async (req, res) => {
  try {
    const userId = req.user.id;

    const assessments = await Assessment.find({
      user: userId,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: assessments.length,
      data: assessments,
    });
  } catch (error) {
    console.error("Get Assessments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch assessments",
      error: error.message,
    });
  }
};

// ======================================================
// GET SINGLE ASSESSMENT
// GET /api/assessments/:id
// ======================================================

const getAssessmentById = async (req, res) => {
  try {
    const userId = req.user.id;
    const assessmentId = req.params.id;

    const assessment = await Assessment.findOne({
      _id: assessmentId,
      user: userId,
    });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: assessment,
    });
  } catch (error) {
    console.error("Get Assessment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch assessment",
      error: error.message,
    });
  }
};

// ======================================================
// SUBMIT ASSESSMENT
// PUT /api/assessments/:id/submit
// ======================================================

const submitAssessment = async (req, res) => {
  try {
    const userId = req.user.id;
    const assessmentId = req.params.id;

    const {
      correctAnswers,
      wrongAnswers,
    } = req.body || {};

    if (
      correctAnswers === undefined ||
      wrongAnswers === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "correctAnswers and wrongAnswers are required",
      });
    }

    const assessment = await Assessment.findOne({
      _id: assessmentId,
      user: userId,
    });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    // Score calculate
    const score =
      (correctAnswers / assessment.totalQuestions) * 100;

    assessment.correctAnswers = correctAnswers;
    assessment.wrongAnswers = wrongAnswers;
    assessment.score = Math.round(score);
    assessment.status = "completed";
    assessment.completedAt = new Date();

    await assessment.save();

    return res.status(200).json({
      success: true,
      message: "Assessment submitted successfully",
      data: assessment,
    });
  } catch (error) {
    console.error("Submit Assessment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit assessment",
      error: error.message,
    });
  }
};

module.exports = {
  createAssessment,
  getAssessments,
  getAssessmentById,
  submitAssessment,
};