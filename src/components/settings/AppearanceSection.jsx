import ThemeToggle from "../shared/ThemeToggle";
import "../../styles/settings/AppearanceSection.css";

function AppearanceSection() {
  return (
    <section className="appearance-section">

      <div className="appearance-header">
        <span>PERSONALIZATION</span>
        <h2>Appearance</h2>
        <p>Customize how Atlas looks on your device.</p>
      </div>

      <div className="appearance-divider"></div>

      <div className="appearance-option">
        <div className="appearance-info">
          <h3>Theme Preference</h3>
          <p>Switch between light and dark appearance.</p>
        </div>

        <ThemeToggle />
      </div>

    </section>
  );
}

export default AppearanceSection;