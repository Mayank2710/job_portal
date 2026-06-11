import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page-container">
      <h1>Job Portal</h1>

      <br />

      <Link to="/login">
        Login
      </Link>

      <br />
      <br />

      <Link to="/register">
        Register
      </Link>
    </div>
  );
}

export default HomePage;