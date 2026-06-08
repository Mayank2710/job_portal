import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "candidate",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await register(formData);
      navigate(response.user.role === "recruiter" ? "/recruiter" : "/jobs", {
        replace: true,
      });
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to register");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-shell">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Create account</p>
        <h1>Start using the portal</h1>

        <label className="field">
          <span>Full name</span>
          <input
            required
            value={formData.fullName}
            onChange={(event) =>
              setFormData((current) => ({ ...current, fullName: event.target.value }))
            }
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            required
            type="email"
            value={formData.email}
            onChange={(event) =>
              setFormData((current) => ({ ...current, email: event.target.value }))
            }
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            required
            type="password"
            minLength="6"
            value={formData.password}
            onChange={(event) =>
              setFormData((current) => ({ ...current, password: event.target.value }))
            }
          />
        </label>

        <label className="field">
          <span>Role</span>
          <select
            value={formData.role}
            onChange={(event) =>
              setFormData((current) => ({ ...current, role: event.target.value }))
            }
          >
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Creating account..." : "Register"}
        </button>

        <p className="muted">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </form>
    </section>
  );
}
