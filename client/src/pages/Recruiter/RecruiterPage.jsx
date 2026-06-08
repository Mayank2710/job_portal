import { useEffect, useMemo, useState } from "react";

import { EmptyState } from "../../components/common/EmptyState";
import { Loader } from "../../components/common/Loader";
import { applicationService } from "../../services/applicationService";
import { companyService } from "../../services/companyService";
import { jobService } from "../../services/jobService";

const defaultCompanyForm = {
  name: "",
  description: "",
  website: "",
  location: "",
};

const defaultJobForm = {
  title: "",
  description: "",
  requirements: "",
  salary: "",
  location: "",
  experienceLevel: "",
  jobType: "Full-Time",
  position: "",
  companyId: "",
};

export function RecruiterPage() {
  const [companies, setCompanies] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [companyForm, setCompanyForm] = useState(defaultCompanyForm);
  const [jobForm, setJobForm] = useState(defaultJobForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const recruiterJobs = useMemo(
    () => jobs.filter((job) => companies.some((company) => company._id === job.companyId?._id)),
    [companies, jobs]
  );

  const loadData = async () => {
    setIsLoading(true);
    setError("");

    try {
      const [companiesResponse, jobsResponse] = await Promise.all([
        companyService.getCompanies(),
        jobService.getJobs(),
      ]);

      setCompanies(companiesResponse.companies || []);
      setJobs(jobsResponse.jobs || []);
    } catch (loadError) {
      setError(loadError.response?.data?.message || "Unable to load recruiter dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateCompany = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await companyService.createCompany(companyForm);
      setMessage(response.message);
      setCompanyForm(defaultCompanyForm);
      await loadData();
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to create company");
    }
  };

  const handleCreateJob = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await jobService.createJob({
        ...jobForm,
        salary: Number(jobForm.salary),
        experienceLevel: Number(jobForm.experienceLevel),
        position: Number(jobForm.position),
      });
      setMessage(response.message);
      setJobForm(defaultJobForm);
      await loadData();
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to create job");
    }
  };

  const handleViewApplicants = async (jobId) => {
    setSelectedJobId(jobId);
    setError("");

    try {
      const response = await applicationService.getApplicantsByJob(jobId);
      setApplicants(response.applications || []);
    } catch (loadError) {
      setError(loadError.response?.data?.message || "Unable to load applicants");
    }
  };

  const handleStatusChange = async (applicationId, status) => {
    setError("");

    try {
      await applicationService.updateStatus(applicationId, status);
      if (selectedJobId) {
        await handleViewApplicants(selectedJobId);
      }
    } catch (updateError) {
      setError(updateError.response?.data?.message || "Unable to update status");
    }
  };

  if (isLoading) {
    return <Loader label="Loading recruiter dashboard..." />;
  }

  return (
    <div className="stack-lg">
      <section className="page-heading">
        <p className="eyebrow">Recruiter Workspace</p>
        <h1>Manage companies, post jobs, and review applicants</h1>
      </section>

      {(message || error) && (
        <p className={error ? "form-error" : "form-success"}>{error || message}</p>
      )}

      <div className="grid-two">
        <form className="card stack-md" onSubmit={handleCreateCompany}>
          <h2>Create company</h2>
          <label className="field">
            <span>Name</span>
            <input
              required
              value={companyForm.name}
              onChange={(event) =>
                setCompanyForm((current) => ({ ...current, name: event.target.value }))
              }
            />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea
              rows="4"
              value={companyForm.description}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
            />
          </label>
          <label className="field">
            <span>Website</span>
            <input
              value={companyForm.website}
              onChange={(event) =>
                setCompanyForm((current) => ({ ...current, website: event.target.value }))
              }
            />
          </label>
          <label className="field">
            <span>Location</span>
            <input
              value={companyForm.location}
              onChange={(event) =>
                setCompanyForm((current) => ({ ...current, location: event.target.value }))
              }
            />
          </label>
          <button className="button" type="submit">
            Save company
          </button>
        </form>

        <form className="card stack-md" onSubmit={handleCreateJob}>
          <h2>Create job</h2>
          <label className="field">
            <span>Title</span>
            <input
              required
              value={jobForm.title}
              onChange={(event) =>
                setJobForm((current) => ({ ...current, title: event.target.value }))
              }
            />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea
              required
              rows="4"
              value={jobForm.description}
              onChange={(event) =>
                setJobForm((current) => ({ ...current, description: event.target.value }))
              }
            />
          </label>
          <label className="field">
            <span>Requirements</span>
            <input
              placeholder="React, Node.js, REST APIs"
              value={jobForm.requirements}
              onChange={(event) =>
                setJobForm((current) => ({ ...current, requirements: event.target.value }))
              }
            />
          </label>
          <div className="grid-two compact-grid">
            <label className="field">
              <span>Salary</span>
              <input
                required
                type="number"
                value={jobForm.salary}
                onChange={(event) =>
                  setJobForm((current) => ({ ...current, salary: event.target.value }))
                }
              />
            </label>
            <label className="field">
              <span>Location</span>
              <input
                required
                value={jobForm.location}
                onChange={(event) =>
                  setJobForm((current) => ({ ...current, location: event.target.value }))
                }
              />
            </label>
            <label className="field">
              <span>Experience</span>
              <input
                required
                type="number"
                value={jobForm.experienceLevel}
                onChange={(event) =>
                  setJobForm((current) => ({
                    ...current,
                    experienceLevel: event.target.value,
                  }))
                }
              />
            </label>
            <label className="field">
              <span>Positions</span>
              <input
                required
                type="number"
                value={jobForm.position}
                onChange={(event) =>
                  setJobForm((current) => ({ ...current, position: event.target.value }))
                }
              />
            </label>
          </div>
          <label className="field">
            <span>Job type</span>
            <select
              value={jobForm.jobType}
              onChange={(event) =>
                setJobForm((current) => ({ ...current, jobType: event.target.value }))
              }
            >
              <option value="Full-Time">Full-Time</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </label>
          <label className="field">
            <span>Company</span>
            <select
              required
              value={jobForm.companyId}
              onChange={(event) =>
                setJobForm((current) => ({ ...current, companyId: event.target.value }))
              }
            >
              <option value="">Select company</option>
              {companies.map((company) => (
                <option key={company._id} value={company._id}>
                  {company.name}
                </option>
              ))}
            </select>
          </label>
          <button className="button" type="submit">
            Publish job
          </button>
        </form>
      </div>

      <section className="stack-md">
        <h2>Your jobs</h2>
        {recruiterJobs.length === 0 ? (
          <EmptyState
            title="No recruiter jobs yet"
            description="Create a company and publish your first opening to begin managing applicants."
          />
        ) : (
          <div className="card-grid">
            {recruiterJobs.map((job) => (
              <article className="card" key={job._id}>
                <p className="eyebrow">{job.companyId?.name}</p>
                <h3>{job.title}</h3>
                <p className="muted">{job.location}</p>
                <button
                  className="button button--ghost"
                  onClick={() => handleViewApplicants(job._id)}
                  type="button"
                >
                  View applicants
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="stack-md">
        <h2>Applicants</h2>
        {applicants.length === 0 ? (
          <EmptyState
            title="No applicants selected"
            description="Choose one of your jobs above to review applications and update statuses."
          />
        ) : (
          <div className="card-grid">
            {applicants.map((application) => (
              <article className="card stack-sm" key={application._id}>
                <h3>{application.applicant?.fullName}</h3>
                <p className="muted">{application.applicant?.email}</p>
                <p className="muted">
                  Skills: {application.applicant?.profile?.skills?.join(", ") || "Not added"}
                </p>
                <label className="field">
                  <span>Status</span>
                  <select
                    value={application.status}
                    onChange={(event) =>
                      handleStatusChange(application._id, event.target.value)
                    }
                  >
                    <option value="applied">Applied</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="interview">Interview</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </label>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
