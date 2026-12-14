import { useState, lazy, Suspense } from "react";
import "../../styles/settings/ProfileSection.css";

const ProfileModal = lazy(
  () => import("./ProfileModal")
);

function ProfileSection() {
  const getUser = () =>
    JSON.parse(localStorage.getItem("atlasCurrentUser") || "{}");

  const [user, setUser] = useState(getUser);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [success, setSuccess] = useState("");

  const fullName = user.name || "Atlas User";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function handleSave(updatedDetails) {
    const account = JSON.parse(
      localStorage.getItem("atlasUser") || "{}"
    );

    const updatedAccount = {
      ...account,
      name: updatedDetails.name,
      email: updatedDetails.email,
      ...(updatedDetails.password && {
        password: updatedDetails.password,
      }),
    };

    const updatedUser = {
      ...user,
      name: updatedDetails.name,
      email: updatedDetails.email,
    };

    localStorage.setItem(
      "atlasUser",
      JSON.stringify(updatedAccount)
    );

    localStorage.setItem(
      "atlasCurrentUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setIsModalOpen(false);
    setSuccess("Profile updated successfully!");

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  }

  return (
    <>
      <section className="profile-section">

        <div className="profile-heading">
          <span className="profile-eyebrow">
            PERSONAL INFORMATION
          </span>

          <h2>Your Profile</h2>

          <p>
            Manage your personal details and account information.
          </p>
        </div>

        <div className="profile-identity">

          <div className="profile-avatar">
            <span>{initials}</span>
          </div>

          <div className="profile-user-details">
            <h3>{fullName}</h3>
            <p>{user.email || "No email available"}</p>
          </div>

        </div>

        <div className="profile-footer">

          <div className="profile-footer-divider"></div>

          <div className="profile-footer-content">
            <div>
              <h4>Personal Details</h4>
              <p>Keep your account information up to date.</p>
            </div>

            <button
              className="edit-profile-btn"
              onClick={() => {
                setSuccess("");
                setIsModalOpen(true);
              }}
            >
              Edit Profile
              <span>↗</span>
            </button>
          </div>

          {success && (
            <p className="profile-success">{success}</p>
          )}

        </div>

      </section>

      {isModalOpen && (
        <Suspense>
          <ProfileModal
            user={user}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSave}
          />
        </Suspense>
      )}
    </>
  );
}

export default ProfileSection;