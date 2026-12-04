const User = require("../models/user.model");

// ==========================================
// GET USER PROFILE
// ==========================================

const getProfile = async (req, res) => {
  try {
    // Auth middleware JWT verify karke
    // req.user.id mein logged-in user ki ID rakhega
    const userId = req.user.id;

    // Database se current user find karo
    // Password response mein nahi chahiye
    const user = await User.findById(userId).select("-password");

    // User nahi mila
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Get Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};

// ==========================================
// UPDATE USER PROFILE
// ==========================================

const updateProfile = async (req, res) => {
  try {
    // JWT middleware se logged-in user ki ID
    const userId = req.user.id;

    // Frontend se data
    const {
      name,
      skillLevel,
      interests,
      goal,
      language,
      dailyStudyTime,
    } = req.body;

    // User find karo
    const user = await User.findById(userId);

    // User nahi mila
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ==========================================
    // BASIC USER FIELD
    // ==========================================

    if (name !== undefined) {
      user.name = name;
    }

    // ==========================================
    // LEARNING PROFILE
    // ==========================================

    // Agar learningProfile exist nahi karta
    // to empty object create karo
    if (!user.learningProfile) {
      user.learningProfile = {};
    }

    if (skillLevel !== undefined) {
      user.learningProfile.skillLevel = skillLevel;
    }

    if (interests !== undefined) {
      user.learningProfile.interests = interests;
    }

    if (goal !== undefined) {
      user.learningProfile.goal = goal;
    }

    if (language !== undefined) {
      user.learningProfile.language = language;
    }

    if (dailyStudyTime !== undefined) {
      user.learningProfile.dailyStudyTime = dailyStudyTime;
    }

    // MongoDB mein save karo
    await user.save();

    // Password ko response se remove karo
    user.password = undefined;

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
};