import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import "../styles/profile.css";

function CandidateDashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-card">
          <h1>
            Candidate Dashboard
          </h1>

          <p>
            Welcome to your
            dashboard.
          </p>

          <div className="dashboard-actions">
            <Link
              to="/candidate-profile"
              className="dashboard-btn"
            >
              Manage Profile
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default CandidateDashboard;