import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";

import ProfileSection from "../components/settings/ProfileSection";
import AppearanceSection from "../components/settings/AppearanceSection";
import AccountActions from "../components/settings/AccountActions";

import "../styles/settings/Settings.css";

function Settings() {
  return (
    <div className="settings-page">
      <Sidebar />

      <main className="settings-main">
        <PageHeader
          eyebrow="YOUR ACCOUNT"
          title="Manage Your"
          highlight="Settings"
          description="Personalize your profile, appearance, and account preferences."
        />

        <div className="settings-top-grid">
          <ProfileSection />
          <AccountActions />
        </div>

        <div className="settings-theme-card">
          <AppearanceSection />
        </div>
      </main>
    </div>
  );
}

export default Settings;
