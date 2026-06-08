import { useEffect, useMemo, useState } from "react";

import { EmptyState } from "../../components/common/EmptyState";
import { Loader } from "../../components/common/Loader";
import { JobCard } from "../../components/ui/JobCard";
import { jobService } from "../../services/jobService";

export function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [jobType, setJobType] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await jobService.getJobs();
        setJobs(response.jobs || []);
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Unable to load jobs");
      } finally {
        setIsLoading(false);
      }
    };

    loadJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyId?.name?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = jobType === "all" || job.jobType === jobType;

      return matchesSearch && matchesType;
    });
  }, [jobType, jobs, searchTerm]);

  if (isLoading) {
    return <Loader label="Fetching jobs..." />;
  }

  return (
    <div className="stack-lg">
      <section className="page-heading">
        <p className="eyebrow">Jobs</p>
        <h1>Find roles that actually match your stack</h1>
      </section>

      <div className="toolbar card">
        <label className="field">
          <span>Search</span>
          <input
            placeholder="Search by role, company, or location"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>

        <label className="field">
          <span>Job type</span>
          <select value={jobType} onChange={(event) => setJobType(event.target.value)}>
            <option value="all">All</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}

      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No jobs found"
          description="Try changing the filters or check back after recruiters add more roles."
        />
      ) : (
        <div className="card-grid">
          {filteredJobs.map((job) => (
            <JobCard job={job} key={job._id} />
          ))}
        </div>
      )}
    </div>
  );
}
