const mongoose = require("mongoose");

const weeklySnapshotSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    weekStart: {
      type: Date,
      required: true,
    },

    weekEnd: {
      type: Date,
      required: true,
    },

    summary: {
      type: String,
      default: "",
    },

    strengths: {
      type: [String],
      default: [],
    },

    weaknesses: {
      type: [String],
      default: [],
    },

    recommendations: {
      type: [String],
      default: [],
    },

    focusTopics: {
      type: [String],
      default: [],
    },

    totalStudyMinutes: {
      type: Number,
      default: 0,
    },

    totalActivities: {
      type: Number,
      default: 0,
    },

    totalQuizAttempts: {
      type: Number,
      default: 0,
    },

    averageScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const WeeklySnapshot = mongoose.model(
  "WeeklySnapshot",
  weeklySnapshotSchema
);

module.exports = WeeklySnapshot;