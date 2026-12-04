const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    // Activity kis user ki hai
    // User ke _id ke saath relation create kar rahe hain
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Activity ka type
    // Example: study, quiz, project, coding
    type: {
      type: String,
      enum: [
        "study",
        "quiz",
        "coding",
        "project",
        "reading",
        "practice",
      ],
      required: true,
    },

    // Activity ka title
    // Example: "React Hooks"
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Activity ke baare me short description
    description: {
      type: String,
      trim: true,
      default: "",
    },

    // User ne kitne minutes activity ki
    // Example: 60 = 1 hour
    duration: {
      type: Number,
      required: true,
      min: 1,
    },

    // Activity kab hui
    date: {
      type: Date,
      default: Date.now,
    },
  },

  {
    // createdAt aur updatedAt automatically create honge
    timestamps: true,
  }
);

// Activity model create kar rahe hain
const Activity = mongoose.model("Activity", activitySchema);

module.exports = Activity;