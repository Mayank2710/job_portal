import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "../styles/navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">
          Job Portal
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/">
          Home
        </Link>

        {user?.role === "candidate" && (
          <>
            <Link to="/candidate-dashboard">
              Dashboard
            </Link>

            <Link to="/candidate-profile">
              Profile
            </Link>

            <Link to="/jobs">
              Jobs
            </Link>

            <Link to="/my-applications">
              Applications
            </Link>
          </>
        )}

        {user?.role === "recruiter" && (
          <>
            <Link to="/recruiter-dashboard">
              Dashboard
            </Link>

            <Link to="/create-job">
              Create Job
            </Link>

            <Link to="/my-jobs">
              My Jobs
            </Link>

            <Link to="/applications">
              Applications
            </Link>
          </>
        )}

        {user && (
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;