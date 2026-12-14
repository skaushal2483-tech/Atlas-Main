import { useState } from "react";
import "../../styles/settings/ProfileSection.css"

function ProfileModal({ user, onClose, onSave }) {
  const nameParts = (user.name || "").trim().split(/\s+/);

  const [form, setForm] = useState({
    firstName: nameParts[0] || "",
    lastName: nameParts.slice(1).join(" "),
    email: user.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setError("Please fill in all profile details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.newPassword || form.currentPassword || form.confirmPassword) {
      const account = JSON.parse(localStorage.getItem("atlasUser") || "{}");

      if (form.currentPassword !== account.password) {
        setError("Your current password is incorrect.");
        return;
      }

      if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(form.newPassword)) {
        setError("New password must have 8+ characters, uppercase, lowercase and a number.");
        return;
      }

      if (form.newPassword !== form.confirmPassword) {
        setError("New passwords do not match.");
        return;
      }
    }

    onSave({
      name: `${form.firstName.trim()} ${form.lastName.trim()}`,
      email: form.email.trim().toLowerCase(),
      password: form.newPassword || undefined,
    });
  }

  return (
    <div className="profile-modal-overlay" onClick={onClose}>
      <div
        className="profile-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="profile-modal-close" onClick={onClose}>
          ×
        </button>

        <div className="profile-modal-header">
          <span>YOUR ACCOUNT</span>
          <h2>Edit Profile</h2>
          <p>Update your personal information.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="profile-modal-fields">
            <div className="profile-modal-row">
              <div className="profile-modal-field">
                <label>First Name</label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                />
              </div>

              <div className="profile-modal-field">
                <label>Last Name</label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                />
              </div>
            </div>

            <div className="profile-modal-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
              />
            </div>

            <div className="profile-modal-divider" />

            <div className="profile-modal-password-heading">
              <h3>Change Password</h3>
              <p>Leave these fields empty if you don't want to change it.</p>
            </div>

            <div className="profile-modal-field">
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={form.currentPassword}
                onChange={handleChange}
                placeholder="Current password"
              />
            </div>

            <div className="profile-modal-field">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="New password"
              />
            </div>

            <div className="profile-modal-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
              />
            </div>
          </div>

          {error && <p className="profile-modal-error">{error}</p>}

          <div className="profile-modal-actions">
            <button type="button" className="profile-modal-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="profile-modal-save">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileModal;