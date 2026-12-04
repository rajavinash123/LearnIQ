const mongoose = require("mongoose");

const learningPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    goal: {
      type: String,
      default: "",
    },

    durationDays: {
      type: Number,
      required: true,
    },

    dailyStudyTime: {
      type: Number,
      required: true,
    },

    focusTopics: {
      type: [String],
      default: [],
    },

    days: [
      {
        day: {
          type: Number,
          required: true,
        },

        topic: {
          type: String,
          required: true,
        },

        tasks: {
          type: [String],
          default: [],
        },

        estimatedMinutes: {
          type: Number,
          default: 60,
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },

    startDate: {
      type: Date,
      default: Date.now,
    },

    endDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const LearningPlan = mongoose.model(
  "LearningPlan",
  learningPlanSchema
);

module.exports = LearningPlan;