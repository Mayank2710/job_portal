import { Link } from "react-router-dom";

const candidateHighlights = [
  "Explore curated openings from modern product and service teams.",
  "Track applications, upload resumes, and keep your profile ready.",
  "Filter jobs by location, experience level, and employment type.",
];

const recruiterHighlights = [
  "Create company profiles and post openings in a few steps.",
  "Review applicants job by job and update hiring status clearly.",
  "Manage your recruiting workflow from one dashboard.",
];

export function HomePage() {
  return (
    <div className="stack-xl">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">MERN Job Platform</p>
          <h1>Hire faster. Apply smarter. Keep the whole flow in one place.</h1>
          <p className="hero__copy">
            This portal gives candidates and recruiters a focused workspace for profiles,
            jobs, resumes, and applications without the clutter of a generic dashboard.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/jobs">
              Browse jobs
            </Link>
            <Link className="button button--ghost" to="/register">
              Create account
            </Link>
          </div>
        </div>

        <div className="hero__panel card">
          <div className="metric-grid">
            <div>
              <strong>Candidate flow</strong>
              <span>Register, login, browse, apply, track</span>
            </div>
            <div>
              <strong>Recruiter flow</strong>
              <span>Create company, post jobs, review applicants</span>
            </div>
            <div>
              <strong>Backend ready</strong>
              <span>JWT auth, MongoDB, Multer, CSV company seeds</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid-two">
        <div className="card">
          <p className="eyebrow">Candidates</p>
          <h2>Everything needed to keep applications moving</h2>
          <ul className="clean-list">
            {candidateHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <p className="eyebrow">Recruiters</p>
          <h2>A recruiter dashboard built around actual hiring tasks</h2>
          <ul className="clean-list">
            {recruiterHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
