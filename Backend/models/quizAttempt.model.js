const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema(
  {
    // Kis user ne quiz attempt kiya
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Kis assessment ko attempt kiya
    assessment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assessment",
      required: true,
    },

    // User ke diye hue answers
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
        },

        answer: {
          type: String,
          required: true,
        },

        isCorrect: {
          type: Boolean,
          required: true,
        },
      },
    ],

    // Total questions
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },

    // Kitne correct
    correctAnswers: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Kitne wrong
    wrongAnswers: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Percentage score
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Quiz attempt status
    status: {
      type: String,
      enum: ["started", "completed"],
      default: "started",
    },

    // Quiz kab complete hua
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const QuizAttempt = mongoose.model(
  "QuizAttempt",
  quizAttemptSchema
);

module.exports = QuizAttempt;