import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

import "../styles/job.css";

function MyApplicationsPage() {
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
            "/applications/my-applications"
          );

        setApplications(
          response.data
            .applications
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
          <h1>
            My Applications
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
                      .job
                      ?.title
                  }
                </h3>

                <p>
                  {
                    application
                      .job
                      ?.company
                      ?.name
                  }
                </p>

                <p>
                  Status:
                  {" "}
                  {
                    application.status
                  }
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}

export default MyApplicationsPage;