import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import { applicationService } from "../../services/applicationService";
import { jobService } from "../../services/jobService";
import { formatCurrency } from "../../utils/formatters";

export function JobDetailsPage() {
  const { jobId } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    const loadJob = async () => {
      try {
        const response = await jobService.getJobById(jobId);
        setJob(response.job);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Unable to load job details");
      } finally {
        setIsLoading(false);
      }
    };

    loadJob();
  }, [jobId]);

  const handleApply = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setIsApplying(true);

    try {
      const response = await applicationService.applyToJob(jobId, { coverLetter });
      setMessage(response.message);
      setCoverLetter("");
    } catch (applyError) {
      setError(applyError.response?.data?.message || "Unable to submit application");
    } finally {
      setIsApplying(false);
    }
  };

  if (isLoading) {
    return <Loader label="Loading job details..." />;
  }

  if (!job) {
    return <p className="form-error">{error || "Job not found"}</p>;
  }

  return (
    <div className="stack-lg">
      <section className="detail-hero card">
        <div className="detail-hero__top">
          <div>
            <p className="eyebrow">{job.companyId?.name || "Company"}</p>
            <h1>{job.title}</h1>
          </div>
          <span className="badge">{job.jobType}</span>
        </div>

        <div className="detail-grid">
          <div>
            <strong>Location</strong>
            <p>{job.location}</p>
          </div>
          <div>
            <strong>Salary</strong>
            <p>{formatCurrency(job.salary)}</p>
          </div>
          <div>
            <strong>Experience</strong>
            <p>{job.experienceLevel} years</p>
          </div>
          <div>
            <strong>Open positions</strong>
            <p>{job.position}</p>
          </div>
        </div>
      </section>

      <div className="grid-two">
        <div className="card stack-md">
          <h2>Description</h2>
          <p>{job.description}</p>

          <h3>Requirements</h3>
          <div className="chip-row">
            {job.requirements?.map((requirement) => (
              <span className="chip" key={requirement}>
                {requirement}
              </span>
            ))}
          </div>
        </div>

        <div className="card stack-md">
          <h2>Apply now</h2>
          {user?.role === "candidate" ? (
            <form className="stack-md" onSubmit={handleApply}>
              <label className="field">
                <span>Cover letter</span>
                <textarea
                  rows="8"
                  placeholder="Tell the recruiter why you're a strong fit"
                  value={coverLetter}
                  onChange={(event) => setCoverLetter(event.target.value)}
                />
              </label>

              {(message || error) && (
                <p className={error ? "form-error" : "form-success"}>{error || message}</p>
              )}

              <button className="button" disabled={isApplying} type="submit">
                {isApplying ? "Applying..." : "Submit application"}
              </button>
            </form>
          ) : (
            <p className="muted">
              Login as a candidate to apply for this role. Recruiters can manage this role
              from the recruiter dashboard.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
