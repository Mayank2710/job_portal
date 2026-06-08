const Job = require("../models/job.model");
const Company = require("../models/company.model");

const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      experienceLevel,
      jobType,
      position,
      companyId,
    } = req.body;

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    if (company.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can create jobs only for your own companies",
      });
    }

    const job = await Job.create({
      title,
      description,
      requirements: Array.isArray(requirements)
        ? requirements
        : String(requirements || "")
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
      salary,
      location,
      experienceLevel,
      jobType,
      position,
      companyId,
      createdBy: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("companyId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("companyId")
      .populate("createdBy", "fullName email role");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own jobs",
      });
    }

    const {
      title,
      description,
      requirements,
      salary,
      location,
      experienceLevel,
      jobType,
      position,
      companyId,
    } = req.body;

    if (companyId && companyId !== job.companyId.toString()) {
      const company = await Company.findById(companyId);

      if (!company) {
        return res.status(404).json({
          success: false,
          message: "Company not found",
        });
      }

      if (company.userId.toString() !== req.user.userId) {
        return res.status(403).json({
          success: false,
          message: "You can only move jobs to your own companies",
        });
      }

      job.companyId = companyId;
    }

    if (title !== undefined) job.title = title;
    if (description !== undefined) job.description = description;
    if (salary !== undefined) job.salary = salary;
    if (location !== undefined) job.location = location;
    if (experienceLevel !== undefined) job.experienceLevel = experienceLevel;
    if (jobType !== undefined) job.jobType = jobType;
    if (position !== undefined) job.position = position;
    if (requirements !== undefined) {
      job.requirements = Array.isArray(requirements)
        ? requirements
        : String(requirements)
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
    }

    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.createdBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own jobs",
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
};
