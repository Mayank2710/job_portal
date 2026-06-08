import { useEffect, useState } from "react";

import { EmptyState } from "../../components/common/EmptyState";
import { Loader } from "../../components/common/Loader";
import { applicationService } from "../../services/applicationService";
import { formatDate } from "../../utils/formatters";

export function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const response = await applicationService.getMyApplications();
        setApplications(response.applications || []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Unable to load applications");
      } finally {
        setIsLoading(false);
      }
    };

    loadApplications();
  }, []);

  if (isLoading) {
    return <Loader label="Loading your applications..." />;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  if (applications.length === 0) {
    return (
      <EmptyState
        title="No applications yet"
        description="Once you apply for a role, it will appear here with the latest status."
      />
    );
  }

  return (
    <div className="stack-lg">
      <section className="page-heading">
        <p className="eyebrow">Applications</p>
        <h1>Track every job you’ve applied for</h1>
      </section>

      <div className="card-grid">
        {applications.map((application) => (
          <article className="card" key={application._id}>
            <p className="eyebrow">{application.jobId?.companyId?.name || "Company"}</p>
            <h2>{application.jobId?.title}</h2>
            <p className="muted">{application.jobId?.location}</p>
            <div className="split-row">
              <span className="badge">{application.status}</span>
              <span className="muted">Applied {formatDate(application.createdAt)}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
