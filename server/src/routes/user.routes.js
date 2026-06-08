const express = require("express");

const {
  getProfile,
  updateProfile,
  uploadResumeFile,
} = require("../controllers/user.controller");

const {
  isAuthenticated,
  isCandidate,
} = require("../middleware/auth.middleware");
const { uploadResume } = require("../middleware/upload.middleware");

const router = express.Router();

router.get("/profile", isAuthenticated, getProfile);

router.put("/profile", isAuthenticated, updateProfile);

router.post(
  "/upload-resume",
  isAuthenticated,
  isCandidate,
  uploadResume.single("resume"),
  uploadResumeFile
);

module.exports = router;
