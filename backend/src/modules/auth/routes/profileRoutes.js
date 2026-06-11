const express = require("express");

const {
  getProfile,
  updateProfile,
  uploadResumeFile,
  viewResume
} = require("../controllers/profileController");

const {
  protect
} = require("../../../middleware/authMiddleware");

const {
  candidateOnly
} = require("../../../middleware/roleMiddleware");

const uploadResume = require("../middleware/uploadResume");

const router = express.Router();

router.get(
  "/me",
  protect,
  candidateOnly,
  getProfile
);

router.put(
  "/update",
  protect,
  candidateOnly,
  updateProfile
);

router.post(    
  "/upload-resume",
  protect,
  candidateOnly,
  uploadResume.single("resume"),
  uploadResumeFile
);

router.get(
  "/resume",
  protect,
  candidateOnly,
  viewResume
);

module.exports = router;