const express = require("express");

const {
  createJob,
  getRecruiterJobs,
  getAllJobs,
  getJobById
} = require(
  "../controllers/jobController"
);

const {
  protect
} = require(
  "../../../middleware/authMiddleware"
);

const {
  recruiterOnly
} = require(
  "../../../middleware/roleMiddleware"
);

const router = express.Router();

router.get(
  "/",
  getAllJobs
);

router.get(
  "/:id",
  getJobById
);

router.post(
  "/",
  protect,
  recruiterOnly,
  createJob
);

router.get(
  "/my-jobs",
  protect,
  recruiterOnly,
  getRecruiterJobs
);

module.exports = router;