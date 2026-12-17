
const express = require("express");
const router = express.Router();
const rateLimit = require("express-rate-limit");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const Admin = require("../models/Admin");
const Enquiry = require("../models/Enquiry");
const authMiddleware = require("../middleware/authMiddleware");
const transporter = require("../config/email");

// =====================================
// LOGIN RATE LIMITER
// Maximum 5 attempts in 15 minutes
// =====================================

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        message: "Too many login attempts. Please try again after 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// =====================================
// FORGOT PASSWORD RATE LIMITER
// Maximum 3 requests in 15 minutes
// =====================================

const forgotPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 3,
    message: {
        message: "Too many password reset requests. Please try again after 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// =====================================
// RESET PASSWORD RATE LIMITER
// Maximum 5 attempts in 15 minutes
// =====================================

const resetPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        message: "Too many password reset attempts. Please try again after 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// =====================================
// ADMIN LOGIN
// =====================================

router.post("/login", loginLimiter, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                message: "Server configuration error"
            });
        }

        const token = jwt.sign(
            { adminId: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Admin login successful",
            token
        });

    } catch (error) {
        console.error("Admin login error:", error.message);
        res.status(500).json({
            message: "Server error"
        });
    }
});

// =====================================
// FORGOT PASSWORD
// =====================================

router.post("/forgot-password", forgotPasswordLimiter, async (req, res) => {
    try {
        const { email } = req.body;

        const genericMessage =
            "If an account exists with this email, a password reset link will be sent.";

        if (!email || !email.trim()) {
            return res.status(200).json({
                message: genericMessage
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        });

        if (!admin) {
            return res.status(200).json({
                message: genericMessage
            });
        }

        if (
            !process.env.EMAIL_USER ||
            !process.env.EMAIL_APP_PASSWORD
        ) {
            console.error("Password reset email is not configured.");

            return res.status(503).json({
                message: "Password reset email is temporarily unavailable."
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        admin.resetPasswordToken = hashedToken;
        admin.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
        admin.resetPasswordRequestedAt = Date.now();

        await admin.save();

        const frontendUrl = process.env.FRONTEND_URL;

        if (!frontendUrl) {
            admin.resetPasswordToken = null;
            admin.resetPasswordExpires = null;
            admin.resetPasswordRequestedAt = null;

            await admin.save();

            return res.status(503).json({
                message: "Password reset is not configured."
            });
        }

        const resetUrl =
            `${frontendUrl}/admin?token=${resetToken}`;

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: admin.email,
                subject: "Birendra Interior - Password Reset",
                html: `
                    <h2>Birendra Interior</h2>
                    <p>We received a request to reset your admin password.</p>
                    <p>This link expires in 15 minutes and can only be used once.</p>
                    <a href="${resetUrl}">Reset My Password</a>
                    <p>If you did not request this, ignore this email.</p>
                `
            });

        } catch (emailError) {
            admin.resetPasswordToken = null;
            admin.resetPasswordExpires = null;
            admin.resetPasswordRequestedAt = null;

            await admin.save();

            throw emailError;
        }

        res.status(200).json({
            message: genericMessage
        });

    } catch (error) {
        console.error("Forgot password error:", error.message);

        res.status(500).json({
            message: "Unable to process password reset request."
        });
    }
});

// =====================================
// RESET PASSWORD
// =====================================

router.post("/reset-password", resetPasswordLimiter, async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (
            typeof token !== "string" ||
            typeof newPassword !== "string" ||
            newPassword.length < 8
        ) {
            return res.status(400).json({
                message: "A valid reset token and password of at least 8 characters are required."
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const admin = await Admin.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!admin) {
            return res.status(400).json({
                message: "Reset link is invalid or expired."
            });
        }

        admin.password = await bcrypt.hash(newPassword, 12);

        admin.resetPasswordToken = null;
        admin.resetPasswordExpires = null;
        admin.resetPasswordRequestedAt = null;

        await admin.save();

        res.status(200).json({
            message: "Password reset successful. Please log in with your new password."
        });

    } catch (error) {
        console.error("Reset password error:", error.message);

        res.status(500).json({
            message: "Unable to reset password."
        });
    }
});

// =====================================
// GET ALL CUSTOMER ENQUIRIES
// ADMIN ONLY
// =====================================

router.get("/enquiries", authMiddleware, async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            message: "Enquiries fetched successfully",
            enquiries
        });

    } catch (error) {
        console.error("Fetch enquiries error:", error.message);

        res.status(500).json({
            message: "Unable to fetch enquiries"
        });
    }
});

module.exports = router;
