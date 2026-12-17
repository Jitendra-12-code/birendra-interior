
const express = require("express");
const router = express.Router();

const Enquiry = require("../models/Enquiry");
const authMiddleware = require("../middleware/authMiddleware");

// PUBLIC: Create customer enquiry
router.post("/", async (req, res) => {
    try {
        const { name, phone, email, message } = req.body;

        if (!name || !phone || !email || !message) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (!/^[0-9]{10}$/.test(phone.trim())) {
            return res.status(400).json({
                message: "Please enter a valid 10-digit phone number"
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (message.trim().length < 10) {
            return res.status(400).json({
                message: "Message must contain at least 10 characters"
            });
        }

        const newEnquiry = new Enquiry({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim().toLowerCase(),
            message: message.trim()
        });

        await newEnquiry.save();

        res.status(201).json({
            message: "Enquiry submitted successfully!",
            enquiry: newEnquiry
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// ADMIN: Get all enquiries
router.get("/", authMiddleware, async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            enquiries
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch enquiries",
            error: error.message
        });
    }
});

// ADMIN: Update enquiry status
router.put("/:id/status", authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "New",
            "Contacted",
            "Completed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid enquiry status"
            });
        }

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            message: "Enquiry status updated successfully",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update enquiry",
            error: error.message
        });
    }
});

// ADMIN: Delete enquiry
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const enquiry = await Enquiry.findByIdAndDelete(
            req.params.id
        );

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            message: "Enquiry deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete enquiry",
            error: error.message
        });
    }
});

module.exports = router;
