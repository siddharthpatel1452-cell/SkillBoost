
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const verifyAdmin = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const cloudinary = require("../config/cloudinary");

// Get all internship applications
router.get("/", verifyAdmin, async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1,
    });

    res.status(200).json(applications);
  } catch (error) {
    console.error("Fetch Applications Error:", error);
    res.status(500).json({
      message: "Unable to fetch applications",
    });
  }
});

// Submit internship application with PDF or image upload
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { fullName, email, phone, reason } = req.body;

    if (!fullName || !email || !phone || !reason || !req.file) {
      return res.status(400).json({
        message: "All fields and a resume file are required.",
      });
    }

    const file = req.file;
    const base64File = file.buffer.toString("base64");
    const dataUri = `data:${file.mimetype};base64,${base64File}`;

    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      folder: "skillboost/resumes",
      resource_type: "auto",
    });

    const newApplication = new Application({
      fullName,
      email,
      phone,
      reason,
      resume: uploadResult.secure_url,
      resumePublicId: uploadResult.public_id,
      resumeFileType: file.mimetype,
    });

    await newApplication.save();

    res.status(201).json({
      message: "Application submitted successfully!",
      application: newApplication,
    });
  } catch (error) {
    console.error("Application Upload Error:", error);
    res.status(500).json({
      message: "Failed to submit application.",
      error: error.message,
    });
  }
});

// Update application status
router.patch("/:id/status", verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Pending", "Reviewed", "Accepted"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update application status",
      error: error.message,
    });
  }
});

// Delete application
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    // Delete uploaded resume from Cloudinary
    if (application.resumePublicId) {
      await cloudinary.uploader.destroy(
        application.resumePublicId,
        { resource_type: "raw" }
      );
    }

    res.json({
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete application",
      error: error.message,
    });
  }
});

module.exports = router;
