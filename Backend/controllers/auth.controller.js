const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

/**
 * @name registerUserController
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req, res) {
    try {
        const { name, email, password } = req.body || {};

        // Required fields check
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Please provide name, email and password",
            });
        }

        // Password minimum length
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters",
            });
        }

        // Email already exists check
        const normalizedEmail = email.trim().toLowerCase();

        const isUserAlreadyExists = await User.findOne({
            email: normalizedEmail,
        });

        if (isUserAlreadyExists) {
            return res.status(409).json({
                message: "Account already exists with this email address",
            });
        }

        // Password ko hash karo
        const hashedPassword = await bcrypt.hash(password, 10);

        // User create karo
        // Role client se nahi le rahe
        // Har normal registration "user" role se start hoga
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role: "user",
        });

        // JWT create karo
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        // JWT ko HTTP-only cookie mein store karo
        res.cookie("token", token, {
            httpOnly: true,

            // Production mein HTTPS ke saath true
            secure: process.env.NODE_ENV === "production",

            // Local frontend/backend ke liye
            sameSite: "lax",
            path: "/",

            // 1 day
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(201).json({
            message: "User registered successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive,
            },
        });
    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}


/**
 * @name loginUserController
 * @description Login a user
 * @access Public
 */
async function loginUserController(req, res) {
    try {
        const { email, password } = req.body || {};

        // Required fields check
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Please provide email and password",
            });
        }

        // User find karo
        // +password because model mein select:false hai
        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");

        // User nahi mila
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        // Account active hai ya nahi
        if (!user.isActive) {
            return res.status(403).json({
                message: "Your account is inactive",
            });
        }

        // Entered password ko database ke hashed password
        // ke saath compare karo
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        // Password incorrect
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        // JWT create karo
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        // Last login update
        user.lastLogin = new Date();
        await user.save();

        // JWT cookie mein store karo
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            message: "User logged in successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive,
            },
        });
    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}


/**
 * @name logoutUserController
 * @description Logout current user
 * @access Private
 */
async function logoutUserController(req, res) {
    try {
        // JWT cookie remove karo
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return res.status(200).json({
            message: "User logged out successfully",
        });
    } catch (error) {
        console.error("Logout Error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}


/**
 * @name getMeUserController
 * @description Get current logged in user details
 * @access Private
 */
async function getMeUserController(req, res) {
    try {
        // authMiddleware JWT se req.user.id set karega
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive,
                learningProfile: user.learningProfile,
                lastLogin: user.lastLogin,
            },
        });
    } catch (error) {
        console.error("Get Me Error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}


module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeUserController,
};