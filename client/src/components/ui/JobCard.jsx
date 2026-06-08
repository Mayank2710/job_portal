import { Link } from "react-router-dom";

import { formatCurrency, titleCase } from "../../utils/formatters";

export function JobCard({ job }) {
  return (
    <article className="card job-card">
      <div className="job-card__header">
        <div>
          <p className="eyebrow">{job.companyId?.name || "Company"}</p>
          <h3>{job.title}</h3>
        </div>
        <span className="badge">{job.jobType}</span>
      </div>

      <p className="muted">{job.description}</p>

      <div className="job-card__meta">
        <span>{job.location}</span>
        <span>{formatCurrency(job.salary)}</span>
        <span>{titleCase(String(job.experienceLevel))} years</span>
      </div>

      <div className="chip-row">
        {job.requirements?.slice(0, 4).map((requirement) => (
          <span className="chip" key={requirement}>
            {requirement}
          </span>
        ))}
      </div>

      <Link className="button button--ghost" to={`/jobs/${job._id}`}>
        View details
      </Link>
    </article>
  );
}
