
const express = require("express");
const router = express.Router();

const Service = require("../models/Service");
const authMiddleware = require("../middleware/authMiddleware");

// GET all active services (public)
router.get("/", async (req, res) => {
    try {
        const services = await Service.find({ isActive: true })
            .sort({ order: 1, createdAt: -1 });

        res.status(200).json({ services });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch services"
        });
    }
});

// ADD a new service (admin only)
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, description, icon, order } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const service = await Service.create({
            title,
            description,
            icon,
            order
        });

        res.status(201).json({
            message: "Service added successfully",
            service
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add service"
        });
    }
});

// UPDATE a service (admin only)

router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { title, description, icon, order, isActive } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;
        if (icon !== undefined) updates.icon = icon;
        if (order !== undefined) updates.order = order;
        if (isActive !== undefined) updates.isActive = isActive;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const service = await Service.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service updated successfully",
            service
        });

    } catch (error) {
        res.status(400).json({
            message: "Unable to update service"
        });
    }
});

// DELETE a service (admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const service = await Service.findByIdAndDelete(req.params.id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete service"
        });
    }
});

module.exports = router;
