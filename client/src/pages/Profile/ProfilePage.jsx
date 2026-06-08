import { useEffect, useState } from "react";

import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../hooks/useAuth";
import { profileService } from "../../services/profileService";

export function ProfilePage() {
  const { refreshProfile, setUser, user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    bio: "",
    skills: "",
    phone: "",
    location: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profileUser = await refreshProfile();
        setFormData({
          fullName: profileUser.fullName || "",
          bio: profileUser.profile?.bio || "",
          skills: profileUser.profile?.skills?.join(", ") || "",
          phone: profileUser.profile?.phone || "",
          location: profileUser.profile?.location || "",
        });
      } catch (loadError) {
        setError(loadError.response?.data?.message || "Unable to load profile");
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [refreshProfile]);

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setIsSaving(true);

    try {
      const response = await profileService.updateProfile(formData);
      setUser(response.user);
      setMessage(response.message);
    } catch (saveError) {
      setError(saveError.response?.data?.message || "Unable to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResumeUpload = async (event) => {
    event.preventDefault();

    if (!resumeFile) {
      setError("Choose a resume file first");
      return;
    }

    setMessage("");
    setError("");
    setIsSaving(true);

    try {
      const response = await profileService.uploadResume(resumeFile);
      setUser(response.user);
      setMessage(response.message);
      setResumeFile(null);
    } catch (uploadError) {
      setError(uploadError.response?.data?.message || "Unable to upload resume");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <Loader label="Loading profile..." />;
  }

  return (
    <div className="stack-lg">
      <section className="page-heading">
        <p className="eyebrow">Profile</p>
        <h1>Keep your information application-ready</h1>
      </section>

      <div className="grid-two">
        <form className="card stack-md" onSubmit={handleProfileSubmit}>
          <h2>Personal details</h2>

          <label className="field">
            <span>Full name</span>
            <input
              value={formData.fullName}
              onChange={(event) =>
                setFormData((current) => ({ ...current, fullName: event.target.value }))
              }
            />
          </label>

          <label className="field">
            <span>Bio</span>
            <textarea
              rows="4"
              value={formData.bio}
              onChange={(event) =>
                setFormData((current) => ({ ...current, bio: event.target.value }))
              }
            />
          </label>

          <label className="field">
            <span>Skills</span>
            <input
              placeholder="React, Node.js, MongoDB"
              value={formData.skills}
              onChange={(event) =>
                setFormData((current) => ({ ...current, skills: event.target.value }))
              }
            />
          </label>

          <label className="field">
            <span>Phone</span>
            <input
              value={formData.phone}
              onChange={(event) =>
                setFormData((current) => ({ ...current, phone: event.target.value }))
              }
            />
          </label>

          <label className="field">
            <span>Location</span>
            <input
              value={formData.location}
              onChange={(event) =>
                setFormData((current) => ({ ...current, location: event.target.value }))
              }
            />
          </label>

          <button className="button" disabled={isSaving} type="submit">
            Save profile
          </button>
        </form>

        <div className="card stack-md">
          <h2>Resume</h2>
          <p className="muted">
            Current file: {user?.profile?.resumeOriginalName || "No resume uploaded yet"}
          </p>

          <form className="stack-md" onSubmit={handleResumeUpload}>
            <label className="field">
              <span>Upload PDF or Word file</span>
              <input
                accept=".pdf,.doc,.docx"
                type="file"
                onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
              />
            </label>

            <button className="button button--ghost" disabled={isSaving} type="submit">
              Upload resume
            </button>
          </form>

          {(message || error) && (
            <p className={error ? "form-error" : "form-success"}>{error || message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
