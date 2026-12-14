import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";
import CalorieTrendCard from "../components/meals/CalorieTrendCard";
import YourJourney from "../components/meals/YourJourney";
import Pagination from "../components/shared/Pagination";

const DeleteConfirmModal = lazy(
  () => import("../components/shared/DeleteConfirmModal")
);

import "../styles/meals/MealLog.css";

const STORAGE_KEY = "atlas_daily_meal_logs";

function getSavedLogs() {
  try {
    const storedLogs = localStorage.getItem(STORAGE_KEY);

    if (!storedLogs) {
      return [];
    }

    const parsedLogs = JSON.parse(storedLogs);

    return Array.isArray(parsedLogs) ? parsedLogs : [];
  } catch (error) {
    console.error("Failed to load saved meal logs:", error);
    return [];
  }
}

function MealLog() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState(getSavedLogs);
  const [logToDelete, setLogToDelete] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const logsPerPage = 11;

  useEffect(() => {
    const refreshLogs = () => {
      setLogs(getSavedLogs());
    };

    window.addEventListener("focus", refreshLogs);
    window.addEventListener("storage", refreshLogs);

    return () => {
      window.removeEventListener("focus", refreshLogs);
      window.removeEventListener("storage", refreshLogs);
    };
  }, []);

  const handleAddLog = () => {
    navigate("/meals/new");
  };

  const handleOpenLog = (log) => {
    navigate(`/meals/${log.date}`);
  };

  const handleDeleteLog = (date) => {
    setLogToDelete(date);
  };

  const handleConfirmDelete = () => {
    if (!logToDelete) return;

    try {
      const updatedLogs = getSavedLogs().filter(
        (log) => log.date !== logToDelete
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedLogs)
      );

      setLogs(updatedLogs);
      setLogToDelete(null);
    } catch (error) {
      console.error("Failed to delete meal log:", error);
    }
  };

  const handleCloseDelete = () => {
    setLogToDelete(null);
  };

  const totalPages = Math.ceil(logs.length / logsPerPage);

  const currentLogs = logs.slice(
    (currentPage - 1) * logsPerPage,
    currentPage * logsPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="meal-log-page">
      <Sidebar />

      <main className="meal-log-main">
        <div className="meal-log-container">

          <PageHeader
            eyebrow="FUEL YOUR PROGRESS"
            title="Meal"
            highlight="Log"
            description={
              <>
                Track your nutrition, build consistency,
                <br className="page-header-desktop-break" />
                and fuel your journey towards a stronger you.
              </>
            }
          />

          <CalorieTrendCard />

          <YourJourney
            logs={currentLogs}
            onAddLog={handleAddLog}
            onOpenLog={handleOpenLog}
            onDeleteLog={handleDeleteLog}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

        </div>
      </main>

      {logToDelete && (
        <Suspense fallback={null}>
          <DeleteConfirmModal
            isOpen={true}
            onConfirm={handleConfirmDelete}
            onClose={handleCloseDelete}
          />
        </Suspense>
      )}
    </div>
  );
}

export default MealLog;
