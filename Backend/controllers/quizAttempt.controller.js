const QuizAttempt = require("../models/quizAttempt.model");
const Assessment = require("../models/assessment.model");
const Activity = require("../models/activity.model");
const mongoose = require("mongoose");

// ======================================================
// START QUIZ ATTEMPT
// POST /api/quiz-attempts
// ======================================================

const startQuizAttempt = async (req, res) => {
  try {
    const userId = req.user.id;
    const { assessmentId } = req.body || {};

    if (!assessmentId) {
      return res.status(400).json({
        success: false,
        message: "Assessment ID is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(assessmentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid assessment ID",
      });
    }

    // Check assessment belongs to this user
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

    const quizAttempt = await QuizAttempt.create({
      user: userId,
      assessment: assessment._id,
      totalQuestions: assessment.totalQuestions,
      status: "started",
    });

    return res.status(201).json({
      success: true,
      message: "Quiz attempt started successfully",
      data: quizAttempt,
    });
  } catch (error) {
    console.error("Start Quiz Attempt Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to start quiz attempt",
      error: error.message,
    });
  }
};


// ======================================================
// GET QUIZ ATTEMPT
// GET /api/quiz-attempts/:id
// ======================================================

const getQuizAttempt = async (req, res) => {
  try {
    const userId = req.user.id;
    const attemptId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(attemptId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz attempt ID",
      });
    }

    const quizAttempt = await QuizAttempt.findOne({
      _id: attemptId,
      user: userId,
    });

    if (!quizAttempt) {
      return res.status(404).json({
        success: false,
        message: "Quiz attempt not found",
      });
    }

    const assessment = await Assessment.findOne({
      _id: quizAttempt.assessment,
      user: userId,
    }).select("-questions.correctAnswer");

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        attempt: quizAttempt,
        assessment,
      },
    });
  } catch (error) {
    console.error("Get Quiz Attempt Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch quiz attempt",
      error: error.message,
    });
  }
};


// ======================================================
// SUBMIT QUIZ ATTEMPT
// PUT /api/quiz-attempts/:id/submit
// ======================================================

const submitQuizAttempt = async (req, res) => {
  try {
    const userId = req.user.id;
    const attemptId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(attemptId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz attempt ID",
      });
    }

    const { answers } = req.body || {};

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Answers must be an array",
      });
    }

    // Find attempt
    const quizAttempt = await QuizAttempt.findOne({
      _id: attemptId,
      user: userId,
    });

    if (!quizAttempt) {
      return res.status(404).json({
        success: false,
        message: "Quiz attempt not found",
      });
    }

    // Prevent submitting same attempt again
    if (quizAttempt.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Quiz attempt is already completed",
      });
    }

    // Get assessment
    const assessment = await Assessment.findOne({
      _id: quizAttempt.assessment,
      user: userId,
    });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    let correctAnswers = 0;
    let wrongAnswers = 0;

    const checkedAnswers = [];

    // Check every answer
    for (const userAnswer of answers) {
      const question = assessment.questions?.id(
        userAnswer.questionId
      );

      if (!question) {
        continue;
      }

      const isCorrect =
        question.correctAnswer === userAnswer.answer;

      if (isCorrect) {
        correctAnswers++;
      } else {
        wrongAnswers++;
      }

      checkedAnswers.push({
        questionId: userAnswer.questionId,
        answer: userAnswer.answer,
        isCorrect,
      });
    }

    // Calculate score
    const score =
      (correctAnswers / assessment.totalQuestions) * 100;

    // Update attempt
    quizAttempt.answers = checkedAnswers;
    quizAttempt.correctAnswers = correctAnswers;
    quizAttempt.wrongAnswers = wrongAnswers;
    quizAttempt.score = Math.round(score);
    quizAttempt.status = "completed";
    quizAttempt.completedAt = new Date();

    await quizAttempt.save();

    assessment.correctAnswers = correctAnswers;
    assessment.wrongAnswers = wrongAnswers;
    assessment.score = Math.round(score);
    assessment.status = "completed";
    assessment.completedAt = quizAttempt.completedAt;
    await assessment.save();

    await Activity.create({
      user: userId,
      type: "quiz",
      title: `Completed ${assessment.topic} quiz`,
      description: "Completed an AI assessment",
      duration: Math.max(1, Math.ceil(assessment.totalQuestions * 2)),
      date: quizAttempt.completedAt,
    });

    const review = assessment.questions.map((question) => {
      const submitted = checkedAnswers.find(
        (answer) => String(answer.questionId) === String(question._id)
      );

      return {
        questionId: question._id,
        question: question.question,
        selectedAnswer: submitted?.answer || null,
        correctAnswer: question.correctAnswer,
        isCorrect: submitted?.isCorrect || false,
      };
    });

    return res.status(200).json({
      success: true,
      message: "Quiz submitted successfully",
      data: {
        attempt: quizAttempt,
        score: quizAttempt.score,
        review,
      },
    });
  } catch (error) {
    console.error("Submit Quiz Attempt Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit quiz",
      error: error.message,
    });
  }
};


module.exports = {
  startQuizAttempt,
  getQuizAttempt,
  submitQuizAttempt,
};