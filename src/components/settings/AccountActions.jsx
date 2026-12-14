import { useNavigate } from "react-router-dom";
import "../../styles/settings/AccountActions.css";

function AccountActions() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("atlasLoggedIn");
    localStorage.removeItem("atlasCurrentUser");
    navigate("/auth", { replace: true });
  }

  function handleDeleteAccount() {
    const confirmed = window.confirm(
      "Are you sure you want to delete your Atlas account? This action cannot be undone."
    );

    if (!confirmed) return;

    localStorage.removeItem("atlasUser");
    localStorage.removeItem("atlasCurrentUser");
    localStorage.removeItem("atlasLoggedIn");

    navigate("/auth", { replace: true });
  }

  return (
    <section className="account-actions-section">

      <div className="account-actions-header">
        <span>ACCOUNT MANAGEMENT</span>
        <h2>Account Actions</h2>
        <p>Manage your Atlas account.</p>
      </div>

      <div className="account-action-list">

        <div className="account-action">
          <div>
            <h3>Log Out</h3>
            <p>Sign out of your Atlas account.</p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Log Out
          </button>
        </div>

        <div className="account-action">
          <div>
            <h3>Delete Account</h3>
            <p>Permanently delete your Atlas account.</p>
          </div>

          <button
            className="delete-account-btn"
            onClick={handleDeleteAccount}
          >
            Delete Account
          </button>
        </div>

      </div>

    </section>
  );
}

export default AccountActions;