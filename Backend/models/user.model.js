const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        // User ka naam
        name: {
            type: String,
            required: true,
            trim: true,
        },

        // User email
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        // Password hash form mein store hoga
        password: {
            type: String,
            required: true,
            select: false,
        },

        // User role
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        // Account active hai ya nahi
        isActive: {
            type: Boolean,
            default: true,
        },

        // Last login time
        lastLogin: {
            type: Date,
            default: null,
        },

        // LearnIQ learning profile
        learningProfile: {
            skillLevel: {
                type: String,
                enum: ["beginner", "intermediate", "advanced"],
                default: "beginner",
            },

            interests: {
                type: [String],
                default: [],
            },

            goal: {
                type: String,
                default: "",
                trim: true,
            },

            language: {
                type: String,
                enum: ["English", "Hindi", "Hinglish"],
                default: "English",
            },

            dailyStudyTime: {
                type: Number,
                min: 15,
                max: 600,
                default: 60,
            },
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;