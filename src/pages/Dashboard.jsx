import Sidebar from "../components/shared/Sidebar";
import StatsCards from "../components/dashboard/StatsCards";
import PersonalRecords from "../components/dashboard/PersonalRecords";
import Metrics from "../components/dashboard/Metrics";
import PageHeader from "../components/shared/PageHeader";

import "../styles/dashboard/Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <main className="dashboard-main">
        <PageHeader
          eyebrow="YOUR FITNESS JOURNEY"
          title="Your Fitness"
          highlight="Dashboard"
          description="Track your progress, celebrate your achievements, and keep getting stronger."
        />

        <Metrics />

        <StatsCards />

        <PersonalRecords />
      </main>
    </div>
  );
}

export default Dashboard;