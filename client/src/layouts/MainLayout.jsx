import { NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

export function MainLayout() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink className="brand" to="/">
          <span className="brand__mark">JP</span>
          <span>Group8A Job Portal</span>
        </NavLink>

        <nav className="site-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/jobs">Jobs</NavLink>
          {user?.role === "candidate" && <NavLink to="/applications">Applications</NavLink>}
          {user?.role === "recruiter" && <NavLink to="/recruiter">Recruiter</NavLink>}
          {isAuthenticated && <NavLink to="/profile">Profile</NavLink>}
        </nav>

        <div className="site-header__actions">
          {isAuthenticated ? (
            <>
              <div className="user-pill">
                <strong>{user?.fullName}</strong>
                <span>{user?.role}</span>
              </div>
              <button className="button button--ghost" onClick={logout} type="button">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink className="button button--ghost" to="/login">
                Login
              </NavLink>
              <NavLink className="button" to="/register">
                Join now
              </NavLink>
            </>
          )}
        </div>
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
