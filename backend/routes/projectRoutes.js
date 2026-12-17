
const express = require("express");
const router = express.Router();

const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../config/upload");
const cloudinary = require("../config/cloudinary");

// GET all active projects (public)
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find({ isActive: true })
            .sort({ order: 1, createdAt: -1 });

        res.status(200).json({ projects });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch projects"
        });
    }
});

// ADD a new project with multiple images (admin only)
router.post("/", authMiddleware, upload.array("images", 10), async (req, res) => {
    try {
        const { title, category, description, order } = req.body;

        if (!title || !category) {
            return res.status(400).json({
                message: "Title and category are required"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "Please upload at least one project image"
            });
        }

        const images = req.files.map((file, index) => ({
            url: file.path,
            publicId: file.filename,
            order: index
        }));

        const project = await Project.create({
            title,
            category,
            image: images[0].url,
            images,
            description,
            order
        });

        res.status(201).json({
            message: "Project added successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add project"
        });
    }
});

// ADD more images to an existing project (admin only)
router.post("/:id/images", authMiddleware, upload.array("images", 10), async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "Please select images"
            });
        }

        const newImages = req.files.map((file, index) => ({
            url: file.path,
            publicId: file.filename,
            order: project.images.length + index
        }));

        project.images.push(...newImages);

        if (!project.image && project.images.length > 0) {
            project.image = project.images[0].url;
        }

        await project.save();

        res.status(200).json({
            message: "Images added successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add images"
        });
    }
});

// DELETE one gallery image (admin only)
router.delete("/:id/images/:imageId", authMiddleware, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const image = project.images.id(req.params.imageId);

        if (!image) {
            return res.status(404).json({
                message: "Image not found"
            });
        }

        await cloudinary.uploader.destroy(image.publicId);

        project.images.pull({ _id: req.params.imageId });

        project.image = project.images.length > 0
            ? project.images[0].url
            : "";

        await project.save();

        res.status(200).json({
            message: "Image deleted successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete image"
        });
    }
});

// UPDATE project details (admin only)
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { title, category, description, order, isActive } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (category !== undefined) updates.category = category;
        if (description !== undefined) updates.description = description;
        if (order !== undefined) updates.order = order;
        if (isActive !== undefined) updates.isActive = isActive;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(400).json({
            message: "Unable to update project"
        });
    }
});

// DELETE an entire project (admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        for (const image of project.images) {
            await cloudinary.uploader.destroy(image.publicId);
        }

        await project.deleteOne();

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete project"
        });
    }
});

module.exports = router;
