import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

import "../styles/profile.css";

function CandidateProfilePage() {
  const [profile, setProfile] =
    useState(null);

  const [resumeUrl, setResumeUrl] =
    useState("");

  const [resumeFile, setResumeFile] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchProfile();
    fetchResume();
  }, []);

  const fetchProfile = async () => {
    try {
      const response =
        await api.get("/profile/me");

      setProfile(response.data.profile);
    } catch (error) {
      console.error(error);
      setError(
        "Failed to load profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchResume = async () => {
    try {
      const response =
        await api.get("/profile/resume");

      setResumeUrl(
        response.data.resumeUrl
      );
    } catch (error) {}
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      await api.put(
        "/profile/update",
        {
          fullName:
            profile.fullName,
          phone: profile.phone,
          location:
            profile.location,
          bio: profile.bio,
          skills:
            profile.skills.join(",")
        }
      );

      setMessage(
        "Profile updated successfully"
      );
    } catch (error) {
      setError(
        "Failed to update profile"
      );
    }
  };

  const handleResumeUpload =
    async (e) => {
      e.preventDefault();

      if (!resumeFile) {
        return;
      }

      const formData =
        new FormData();

      formData.append(
        "resume",
        resumeFile
      );

      try {
        await api.post(
          "/profile/upload-resume",
          formData
        );

        setMessage(
          "Resume uploaded successfully"
        );

        fetchResume();
      } catch (error) {
        setError(
          "Resume upload failed"
        );
      }
    };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="profile-container">
          Loading...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-card">
          <h1>
            Candidate Profile
          </h1>

          {message && (
            <div className="success-box">
              {message}
            </div>
          )}

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSave}
          >
            <div className="form-group">
              <label>
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={
                  profile.fullName
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                value={
                  profile.email
                }
                disabled
              />
            </div>

            <div className="form-group">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                value={
                  profile.phone ||
                  ""
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="form-group">
              <label>
                Location
              </label>

              <input
                type="text"
                name="location"
                value={
                  profile.location ||
                  ""
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="form-group">
              <label>Bio</label>

              <textarea
                name="bio"
                value={
                  profile.bio || ""
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="form-group">
              <label>
                Skills
              </label>

              <input
                type="text"
                value={(
                  profile.skills ||
                  []
                ).join(",")}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    skills:
                      e.target.value.split(
                        ","
                      )
                  })
                }
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
            >
              Save Profile
            </button>
          </form>

          <hr />

          <h2>Resume</h2>

          <form
            onSubmit={
              handleResumeUpload
            }
          >
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setResumeFile(
                  e.target.files[0]
                )
              }
            />

            <button
              type="submit"
              className="primary-btn"
            >
              Upload Resume
            </button>
          </form>

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="resume-link"
            >
              View Resume
            </a>
          )}
        </div>
      </div>
    </>
  );
}

export default CandidateProfilePage;