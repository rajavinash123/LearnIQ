const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    // Assessment kis user ka hai
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Assessment kis topic par hai
    topic: {
      type: String,
      required: true,
      trim: true,
    },

    // Assessment type
    type: {
      type: String,
      enum: [
        "quiz",
        "skill-check",
        "practice-test",
      ],
      default: "quiz",
    },

    // Total questions
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },

    // AI generated quiz questions
    questions: [
      {
        question: {
          type: String,
          required: true,
          trim: true,
        },
        options: {
          type: [String],
          required: true,
          validate: {
            validator: (options) => options.length === 4,
            message: "Each question must have exactly 4 options",
          },
        },
        correctAnswer: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    // Correct answers
    correctAnswers: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Wrong answers
    wrongAnswers: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Final score
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Assessment complete hua ya nahi
    status: {
      type: String,
      enum: ["started", "completed"],
      default: "started",
    },

    // Assessment kab complete hua
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Assessment = mongoose.model(
  "Assessment",
  assessmentSchema
);

module.exports = Assessment;