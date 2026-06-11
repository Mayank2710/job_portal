const express = require("express");

const {
  applyJob,
  getMyApplications,
  getRecruiterApplications,
  updateApplicationStatus
} = require(
  "../controllers/applicationController"
);

const {
  protect
} = require(
  "../../../middleware/authMiddleware"
);

const {
  candidateOnly,
  recruiterOnly
} = require(
  "../../../middleware/roleMiddleware"
);

const router = express.Router();

router.post(
  "/apply/:jobId",
  protect,
  candidateOnly,
  applyJob
);

router.get(
  "/my-applications",
  protect,
  candidateOnly,
  getMyApplications
);

router.get(
  "/recruiter",
  protect,
  recruiterOnly,
  getRecruiterApplications
);

router.put(
  "/:id/status",
  protect,
  recruiterOnly,
  updateApplicationStatus
);

module.exports = router;