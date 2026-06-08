const express = require("express");

const {
  applyJob,
  getMyApplications,
  getApplicantsByJob,
  updateApplicationStatus,
} = require("../controllers/application.controller");
const {
  isAuthenticated,
  isCandidate,
  isRecruiter,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/apply/:jobId", isAuthenticated, isCandidate, applyJob);
router.get("/my-applications", isAuthenticated, isCandidate, getMyApplications);
router.get("/job/:jobId", isAuthenticated, isRecruiter, getApplicantsByJob);
router.put("/status/:applicationId", isAuthenticated, isRecruiter, updateApplicationStatus);

module.exports = router;
