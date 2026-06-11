import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

import "../styles/job.css";

function CreateJobPage() {
  const [companies, setCompanies] =
    useState([]);

  const [message, setMessage] =
    useState("");

  const [formData, setFormData] =
    useState({
      title: "",
      company: "",
      location: "",
      employmentType: "Full Time",
      experienceLevel: "Junior",
      salaryMin: "",
      salaryMax: "",
      skills: "",
      description: ""
    });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies =
    async () => {
      try {
        const response =
          await api.get(
            "/companies"
          );

        setCompanies(
          response.data.companies
        );
      } catch (error) {
        console.error(error);
      }
    };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const response =
          await api.post(
            "/jobs",
            formData
          );

        setMessage(
          response.data.message
        );

        setFormData({
          title: "",
          company: "",
          location: "",
          employmentType:
            "Full Time",
          experienceLevel:
            "Junior",
          salaryMin: "",
          salaryMax: "",
          skills: "",
          description: ""
        });
      } catch (error) {
        setMessage(
          error.response?.data
            ?.message ||
            "Failed to create job"
        );
      }
    };

  return (
    <>
      <Navbar />

      <div className="job-page">
        <div className="job-card">
          <h1>Create Job</h1>

          {message && (
            <div className="success-box">
              {message}
            </div>
          )}

          <form
            onSubmit={
              handleSubmit
            }
          >
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={
                formData.title
              }
              onChange={
                handleChange
              }
              required
            />

            <select
              name="company"
              value={
                formData.company
              }
              onChange={
                handleChange
              }
              required
            >
              <option value="">
                Select Company
              </option>

              {companies.map(
                (company) => (
                  <option
                    key={
                      company._id
                    }
                    value={
                      company._id
                    }
                  >
                    {company.name}
                  </option>
                )
              )}
            </select>

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={
                formData.location
              }
              onChange={
                handleChange
              }
              required
            />

            <input
              type="number"
              name="salaryMin"
              placeholder="Minimum Salary"
              value={
                formData.salaryMin
              }
              onChange={
                handleChange
              }
              required
            />

            <input
              type="number"
              name="salaryMax"
              placeholder="Maximum Salary"
              value={
                formData.salaryMax
              }
              onChange={
                handleChange
              }
              required
            />

            <input
              type="text"
              name="skills"
              placeholder="React, Node.js, MongoDB"
              value={
                formData.skills
              }
              onChange={
                handleChange
              }
              required
            />

            <textarea
              name="description"
              placeholder="Job Description"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
              required
            />

            <button
              type="submit"
              className="job-btn"
            >
              Create Job
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default CreateJobPage;