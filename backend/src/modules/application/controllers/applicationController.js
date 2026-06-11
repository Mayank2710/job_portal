const Application = require(
  "../models/Application"
);

const Job = require(
  "../../job/models/Job"
);

const applyJob = async (
  req,
  res
) => {
  try {
    const { jobId } = req.params;

    const job =
      await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const existingApplication =
      await Application.findOne({
        candidate: req.user._id,
        job: jobId
      });

    if (
      existingApplication
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Already applied for this job"
      });
    }

    const application =
      await Application.create({
        candidate:
          req.user._id,

        recruiter:
          job.recruiter,

        job: job._id
      });

    res.status(201).json({
      success: true,
      message:
        "Application submitted successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyApplications =
  async (req, res) => {
    try {
      const applications =
        await Application.find({
          candidate:
            req.user._id
        })
          .populate({
            path: "job",
            populate: {
              path: "company"
            }
          })
          .sort({
            createdAt: -1
          });

      res.status(200).json({
        success: true,
        count:
          applications.length,
        applications
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };

const getRecruiterApplications =
  async (req, res) => {
    try {
      const applications =
        await Application.find({
          recruiter:
            req.user._id
        })
          .populate(
            "candidate",
            "-password"
          )
          .populate({
            path: "job",
            populate: {
              path: "company"
            }
          })
          .sort({
            createdAt: -1
          });

      res.status(200).json({
        success: true,
        count:
          applications.length,
        applications
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };

const updateApplicationStatus =
  async (req, res) => {
    try {
      const { status } =
        req.body;

      const application =
        await Application.findById(
          req.params.id
        );

      if (!application) {
        return res.status(404).json({
          success: false,
          message:
            "Application not found"
        });
      }

      application.status =
        status;

      await application.save();

      res.status(200).json({
        success: true,
        message:
          "Status updated successfully",
        application
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };

module.exports = {
  applyJob,
  getMyApplications,
  getRecruiterApplications,
  updateApplicationStatus
};