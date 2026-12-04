const Activity = require("../models/activity.model");
const mongoose = require("mongoose");

// ==========================================
// CREATE ACTIVITY
// ==========================================

const createActivity = async (req, res) => {
  try {
    // auth middleware se logged-in user ki ID milegi
    const userId = req.user.id;

    // Frontend se activity data
    const {
      type,
      title,
      description,
      duration,
      date,
    } = req.body || {};

    // Basic required field check
    if (!type || !title || duration === undefined) {
      return res.status(400).json({
        success: false,
        message: "Type, title and duration are required",
      });
    }

    if (!Number.isFinite(Number(duration)) || Number(duration) < 1) {
      return res.status(400).json({
        success: false,
        message: "Duration must be at least 1 minute",
      });
    }
    // New activity create kar rahe hain
    const activity = await Activity.create({
      user: userId,
      type,
      title,
      description,
      duration,
      date,
    });

    return res.status(201).json({
      success: true,
      message: "Activity created successfully",
      data: activity,
    });
  } catch (error) {
    console.error("Create Activity Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create activity",
    });
  }
};

// ==========================================
// GET ALL USER ACTIVITIES
// ==========================================

const getActivities = async (req, res) => {
  try {
    // Logged-in user ki ID
    const userId = req.user.id;

    // Sirf current user ki activities fetch karenge
    const activities = await Activity.find({
      user: userId,
    }).sort({
      date: -1,
    });

    return res.status(200).json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (error) {
    console.error("Get Activities Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch activities",
    });
  }
};

// ==========================================
// GET SINGLE ACTIVITY
// ==========================================

const getActivityById = async (req, res) => {
  try {
    // Logged-in user ki ID
    const userId = req.user.id;

    // URL se activity ID
    const activityId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(activityId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid activity ID",
      });
    }

    // Activity ko ID + user dono se search karenge
    //
    // Isse user kisi doosre user ki activity
    // access nahi kar paayega
    const activity = await Activity.findOne({
      _id: activityId,
      user: userId,
    });

    // Activity nahi mili
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: activity,
    });
  } catch (error) {
    console.error("Get Activity Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch activity",
    });
  }
};

// ==========================================
// UPDATE ACTIVITY
// ==========================================

const updateActivity = async (req, res) => {
  try {
    // Logged-in user
    const userId = req.user.id;

    // URL se activity ID
    const activityId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(activityId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid activity ID",
      });
    }

    // Frontend se updated data
    const {
      type,
      title,
      description,
      duration,
      date,
    } = req.body || {};

    if (!type || !title || duration === undefined) {
      return res.status(400).json({
        success: false,
        message: "Type, title and duration are required",
      });
    }

    if (!Number.isFinite(Number(duration)) || Number(duration) < 1) {
      return res.status(400).json({
        success: false,
        message: "Duration must be at least 1 minute",
      });
    }

    // Activity find + update
    //
    // user: userId important hai
    // taaki doosre user ki activity update na ho
    const activity = await Activity.findOneAndUpdate(
      {
        _id: activityId,
        user: userId,
      },
      {
        type,
        title,
        description,
        duration,
        date,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    // Activity exist nahi karti
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Activity updated successfully",
      data: activity,
    });
  } catch (error) {
    console.error("Update Activity Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update activity",
    });
  }
};

// ==========================================
// DELETE ACTIVITY
// ==========================================

const deleteActivity = async (req, res) => {
  try {
    // Logged-in user
    const userId = req.user.id;

    // URL se activity ID
    const activityId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(activityId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid activity ID",
      });
    }

    // Activity delete
    //
    // user: userId ensure karta hai ki
    // user sirf apni activity delete kar sake
    const activity = await Activity.findOneAndDelete({
      _id: activityId,
      user: userId,
    });

    // Activity nahi mili
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Activity deleted successfully",
    });
  } catch (error) {
    console.error("Delete Activity Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete activity",
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  createActivity,
  getActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
};