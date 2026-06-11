import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

import "../styles/auth.css";

function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/login",
        formData
      );

      login(
        response.data.user,
        response.data.token
      );

      if (
        response.data.user.role ===
        "candidate"
      ) {
        navigate("/candidate-dashboard");
      } else {
        navigate("/recruiter-dashboard");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        <div className="auth-header">
          <h2>Candidate / Recruiter Login</h2>

          <p className="auth-subtitle">
            Sign in to access your account
          </p>
        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Signing In..."
            : "Login"}
        </button>

        <div className="auth-info-box">
          <p>
            Recruiter accounts are provided
            by system administration.
          </p>
        </div>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">
            Create Candidate Account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;