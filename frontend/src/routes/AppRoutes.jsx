import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

import CandidateDashboard from "../pages/CandidateDashboard";
import CandidateProfilePage from "../pages/CandidateProfilePage";
import CandidateJobsPage from "../pages/CandidateJobsPage";
import MyApplicationsPage from "../pages/MyApplicationsPage";

import RecruiterDashboard from "../pages/RecruiterDashboard";
import CreateJobPage from "../pages/CreateJobPage";
import MyJobsPage from "../pages/MyJobsPage";
import RecruiterApplicationsPage from "../pages/RecruiterApplicationsPage";

import RoleProtectedRoute from "./RoleProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage />}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/register"
        element={<RegisterPage />}
      />

      {/* Candidate Routes */}

      <Route
        path="/candidate-dashboard"
        element={
          <RoleProtectedRoute role="candidate">
            <CandidateDashboard />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/candidate-profile"
        element={
          <RoleProtectedRoute role="candidate">
            <CandidateProfilePage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/jobs"
        element={
          <RoleProtectedRoute role="candidate">
            <CandidateJobsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/my-applications"
        element={
          <RoleProtectedRoute role="candidate">
            <MyApplicationsPage />
          </RoleProtectedRoute>
        }
      />

      {/* Recruiter Routes */}

      <Route
        path="/recruiter-dashboard"
        element={
          <RoleProtectedRoute role="recruiter">
            <RecruiterDashboard />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/create-job"
        element={
          <RoleProtectedRoute role="recruiter">
            <CreateJobPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/my-jobs"
        element={
          <RoleProtectedRoute role="recruiter">
            <MyJobsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <RoleProtectedRoute role="recruiter">
            <RecruiterApplicationsPage />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<NotFoundPage />}
      />
    </Routes>
  );
}

export default AppRoutes;