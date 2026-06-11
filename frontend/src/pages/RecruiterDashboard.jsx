import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import "../styles/job.css";

function RecruiterDashboard() {
  return (
    <>
      <Navbar />

      <div className="job-page">
        <div className="job-card">
          <h1>
            Recruiter Dashboard
          </h1>

          <p>
            Manage recruitment
            activities.
          </p>

          <div className="dashboard-actions">
            <Link
              to="/create-job"
              className="job-btn"
            >
              Create Job
            </Link>

            <Link
              to="/my-jobs"
              className="job-btn"
            >
              My Jobs
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default RecruiterDashboard;