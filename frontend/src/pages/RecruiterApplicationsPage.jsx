import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

import "../styles/job.css";

function RecruiterApplicationsPage() {
  const [
    applications,
    setApplications
  ] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications =
    async () => {
      try {
        const response =
          await api.get(
            "/applications/recruiter"
          );

        setApplications(
          response.data
            .applications
        );
      } catch (error) {
        console.error(error);
      }
    };

  const updateStatus =
    async (
      applicationId,
      status
    ) => {
      try {
        await api.put(
          `/applications/${applicationId}/status`,
          {
            status
          }
        );

        fetchApplications();
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <>
      <Navbar />

      <div className="job-page">
        <div className="job-card">
          <h1>
            Applications
          </h1>

          {applications.map(
            (
              application
            ) => (
              <div
                key={
                  application._id
                }
                className="job-item"
              >
                <h3>
                  {
                    application
                      .candidate
                      ?.fullName
                  }
                </h3>

                <p>
                  {
                    application
                      .candidate
                      ?.email
                  }
                </p>

                <p>
                  Job:
                  {" "}
                  {
                    application
                      .job
                      ?.title
                  }
                </p>

                <p>
                  Status:
                  {" "}
                  {
                    application.status
                  }
                </p>

                <div className="dashboard-actions">
                  <button
                    className="job-btn"
                    onClick={() =>
                      updateStatus(
                        application._id,
                        "shortlisted"
                      )
                    }
                  >
                    Shortlist
                  </button>

                  <button
                    className="job-btn"
                    onClick={() =>
                      updateStatus(
                        application._id,
                        "rejected"
                      )
                    }
                  >
                    Reject
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}

export default RecruiterApplicationsPage;