const Application = require("../models/application.model");
const Job = require("../models/job.model");
const User = require("../models/user.model");

const applyJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const applicant = await User.findById(
      req.user.userId
    );

    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!applicant.profile.resume) {
      return res.status(400).json({
        success: false,
        message:
          "Please upload your resume before applying",
      });
    }

    const existingApplication =
      await Application.findOne({
        jobId,
        applicant: req.user.userId,
      });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message:
          "You have already applied for this job",
      });
    }

    const application =
      await Application.create({
        jobId,
        applicant: req.user.userId,
        recruiterId: job.createdBy,
        companyId: job.companyId,
        coverLetter: coverLetter || "",

        resume: applicant.profile.resume,
        resumeOriginalName:
          applicant.profile.resumeOriginalName,
      });

    return res.status(201).json({
      success: true,
      message:
        "Application submitted successfully",
      application,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyApplications = async (
  req,
  res
) => {
  try {
    const applications =
      await Application.find({
        applicant: req.user.userId,
      })
        .populate({
          path: "jobId",
          populate: {
            path: "companyId",
          },
        })
        .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getApplicantsByJob = async (
  req,
  res
) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (
      job.createdBy.toString() !==
      req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can only view applicants for your own jobs",
      });
    }

    const applications =
      await Application.find({
        jobId,
      })
        .populate(
          "applicant",
          "fullName email role profile"
        )
        .populate("jobId")
        .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateApplicationStatus =
  async (req, res) => {
    try {
      const { applicationId } = req.params;
      const { status } = req.body;

      const allowedStatuses = [
        "applied",
        "reviewing",
        "shortlisted",
        "interview",
        "rejected",
        "hired",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid application status",
        });
      }

      const application =
        await Application.findById(
          applicationId
        ).populate("jobId");

      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }

      if (
        application.jobId.createdBy.toString() !==
        req.user.userId
      ) {
        return res.status(403).json({
          success: false,
          message:
            "You can only update applicants for your own jobs",
        });
      }

      application.status = status;

      await application.save();

      return res.status(200).json({
        success: true,
        message:
          "Application status updated successfully",
        application,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

module.exports = {
  applyJob,
  getMyApplications,
  getApplicantsByJob,
  updateApplicationStatus,
};