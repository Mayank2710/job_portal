const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    employmentType: {
      type: String,
      enum: [
        "Full Time",
        "Part Time",
        "Internship",
        "Contract",
        "Remote"
      ],
      required: true
    },

    experienceLevel: {
      type: String,
      enum: [
        "Fresher",
        "Junior",
        "Mid",
        "Senior",
        "Lead"
      ],
      required: true
    },

    salaryMin: {
      type: Number,
      required: true
    },

    salaryMax: {
      type: Number,
      required: true
    },

    skills: [
      {
        type: String
      }
    ],

    description: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Job",
  jobSchema
);