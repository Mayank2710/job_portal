import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import "../styles/job.css";

function CandidateJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get("/jobs");
      setJobs(response.data.jobs);
    } catch (error) {
      console.error(error);
    }
  };

  const applyJob = async (jobId) => {
    try {
      const response = await api.post(
        `/applications/apply/${jobId}`
      );

      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Application failed"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="job-page">
        <div className="job-card">
          <h1>Available Jobs</h1>

          {message && (
            <div className="success-box">
              {message}
            </div>
          )}

          {jobs.map((job) => (
            <div
              key={job._id}
              className="job-item"
            >
              <h3>{job.title}</h3>

              <p>{job.company?.name}</p>

              <p>{job.location}</p>

              <p>
                ₹{job.salaryMin} - ₹
                {job.salaryMax}
              </p>

              <button
                className="job-btn"
                onClick={() =>
                  applyJob(job._id)
                }
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CandidateJobsPage;