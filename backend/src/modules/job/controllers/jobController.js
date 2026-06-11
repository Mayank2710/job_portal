const Job = require("../models/Job");

const Company = require(
  "../../company/models/Company"
);

const createJob = async (
  req,
  res
) => {
  try {
    const {
      title,
      company,
      location,
      employmentType,
      experienceLevel,
      salaryMin,
      salaryMax,
      skills,
      description
    } = req.body;

    const companyExists =
      await Company.findById(company);

    if (!companyExists) {
      return res.status(404).json({
        success: false,
        message: "Company not found"
      });
    }

    const job = await Job.create({
      title,
      company,
      recruiter: req.user._id,
      location,
      employmentType,
      experienceLevel,
      salaryMin,
      salaryMax,
      skills: skills
        .split(",")
        .map((item) =>
          item.trim()
        ),
      description
    });

    res.status(201).json({
      success: true,
      message:
        "Job created successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getRecruiterJobs =
  async (req, res) => {
    try {
      const jobs =
        await Job.find({
          recruiter: req.user._id
        })
          .populate("company")
          .sort({
            createdAt: -1
          });

      res.status(200).json({
        success: true,
        count: jobs.length,
        jobs
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };

const getAllJobs = async (
  req,
  res
) => {
  try {
    const jobs =
      await Job.find({
        status: "open"
      })
        .populate("company")
        .sort({
          createdAt: -1
        });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getJobById = async (
  req,
  res
) => {
  try {
    const job =
      await Job.findById(
        req.params.id
      ).populate("company");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createJob,
  getRecruiterJobs,
  getAllJobs,
  getJobById
};