const express = require("express");

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/job.controller");

const { isAuthenticated, isRecruiter } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", isAuthenticated, isRecruiter, createJob);
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.put("/:id", isAuthenticated, isRecruiter, updateJob);
router.delete("/:id", isAuthenticated, isRecruiter, deleteJob);

module.exports = router;
