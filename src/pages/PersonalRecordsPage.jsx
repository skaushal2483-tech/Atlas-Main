import { useEffect, useState, lazy, Suspense } from "react";
import Sidebar from "../components/shared/Sidebar";

import PageHeader from "../components/shared/PageHeader"
import PRAddCard from "../components/personalRecords/PRAddCard";
import PRDisplayCard from "../components/personalRecords/PRDisplayCard";

const DeleteConfirmModal = lazy(
  () => import("../components/shared/DeleteConfirmModal")
);

const PRModal = lazy(
  () => import("../components/personalRecords/PRModal")
);

import "../styles/personalRecords/PersonalRecordsPage.css";
import { useTheme } from "../context/ThemeContext";


const STORAGE_KEY = "atlas_personal_records";

function PersonalRecordsPage() {
  const { isDark, setIsDark } = useTheme();

  const [records, setRecords] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);

  useEffect(() => {
    try {
      const savedRecords = localStorage.getItem(STORAGE_KEY);

      if (savedRecords) {
        const parsedRecords = JSON.parse(savedRecords);

        if (Array.isArray(parsedRecords)) {
          setRecords(parsedRecords);
        }
      }
    } catch (error) {
      console.error("Failed to load personal records:", error);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error("Failed to save personal records:", error);
    }
  }, [records, hasLoaded]);

  const handleOpenCreate = () => {
    setRecordToEdit(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setRecordToEdit(record);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setRecordToEdit(null);
  };

  const handleSave = (recordData) => {
    if (recordData.id) {
      setRecords((previousRecords) =>
        previousRecords.map((record) =>
          record.id === recordData.id
            ? { ...record, ...recordData }
            : record
        )
      );
    } else {
      const newRecord = {
        ...recordData,
        id: crypto.randomUUID(),
      };

      setRecords((previousRecords) => [
        newRecord,
        ...previousRecords,
      ]);
    }

    handleCloseModal();
  };

  const handleDelete = (recordId) => {
    const record = records.find((item) => item.id === recordId);

    if (!record) return;

    setRecordToDelete(record);
  };

  const handleConfirmDelete = () => {
    if (!recordToDelete) return;

    setRecords((previousRecords) =>
      previousRecords.filter(
        (item) => item.id !== recordToDelete.id
      )
    );

    setRecordToDelete(null);
  };

  const handleCloseDelete = () => {
    setRecordToDelete(null);
  };

  return (
    <div className="pr-page">
      <Sidebar />

      <main className="pr-page-main">
        <div className="pr-page-container">
          <PageHeader
            eyebrow="YOUR FITNESS JOURNEY"
            title="Personal"
            highlight="Records"
            description="Every milestone tells a story."
          />


          <section className="pr-page-grid" aria-label="Personal records">
            <PRAddCard onClick={handleOpenCreate} />

            {records.map((record) => (
              <PRDisplayCard
                key={record.id}
                record={record}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </section>
        </div>
      </main>

      {isModalOpen && (
        <Suspense>
          <PRModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onSave={handleSave}
            record={recordToEdit}
          />
        </Suspense>
      )}

      {recordToDelete && (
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

export default PersonalRecordsPage;
