import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await login(formData);
      const redirectTo =
        location.state?.from?.pathname ||
        (response.user.role === "recruiter" ? "/recruiter" : "/jobs");

      navigate(redirectTo, { replace: true });
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to login");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-shell">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p>
        <h1>Login to continue</h1>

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
            value={formData.password}
            onChange={(event) =>
              setFormData((current) => ({ ...current, password: event.target.value }))
            }
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button className="button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing in..." : "Login"}
        </button>

        <p className="muted">
          Need an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </section>
  );
}
