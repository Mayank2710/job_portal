import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

import "../styles/job.css";

function MyJobsPage() {
  const [jobs, setJobs] =
    useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response =
        await api.get(
          "/jobs/my-jobs"
        );

      setJobs(
        response.data.jobs
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="job-page">
        <div className="job-card">
          <h1>My Jobs</h1>

          {jobs.length === 0 && (
            <p>
              No jobs created yet.
            </p>
          )}

          {jobs.map((job) => (
            <div
              key={job._id}
              className="job-item"
            >
              <h3>
                {job.title}
              </h3>

              <p>
                <strong>
                  Company:
                </strong>{" "}
                {
                  job.company
                    ?.name
                }
              </p>

              <p>
                <strong>
                  Location:
                </strong>{" "}
                {job.location}
              </p>

              <p>
                <strong>
                  Experience:
                </strong>{" "}
                {
                  job.experienceLevel
                }
              </p>

              <p>
                <strong>
                  Salary:
                </strong>{" "}
                ₹{job.salaryMin}
                {" - "}
                ₹{job.salaryMax}
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                {job.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default MyJobsPage;