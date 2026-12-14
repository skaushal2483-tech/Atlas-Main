import { useEffect, useState, lazy, Suspense } from "react";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";

import BodyMetricAddCard from "../components/bodyMetrics/BodyMetricAddCard";
import BodyMetricDisplayCard from "../components/bodyMetrics/BodyMetricDisplayCard";
import Pagination from "../components/shared/Pagination";

const DeleteConfirmModal = lazy(
  () => import("../components/shared/DeleteConfirmModal")
);

const BodyMetricModal = lazy(
  () => import("../components/bodyMetrics/BodyMetricModal")
);

import "../styles/bodyMetrics/BodyMetrics.css";

const STORAGE_KEY = "atlas_body_metrics";

function BodyMetrics() {
  const [records, setRecords] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 11;

  // Load saved measurements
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
      console.error("Failed to load body metrics:", error);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  // Save measurements
  useEffect(() => {
    if (!hasLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(records)
      );
    } catch (error) {
      console.error("Failed to save body metrics:", error);
    }
  }, [records, hasLoaded]);

  // Open modal for a new log
  function handleOpenCreate() {
    setRecordToEdit(null);
    setIsModalOpen(true);
  }

  // Open modal for editing
  function handleEdit(record) {
    setRecordToEdit(record);
    setIsModalOpen(true);
  }

  // Close modal
  function handleCloseModal() {
    setIsModalOpen(false);
    setRecordToEdit(null);
  }

  // Save new or edited measurement
  function handleSave(recordData) {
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

      setCurrentPage(1);
    }

    handleCloseModal();
  }

  // Delete measurement
  function handleDelete(recordId) {
    const record = records.find(
      (item) => item.id === recordId
    );

    if (!record) return;

    setRecordToDelete(record);
  }

  function handleConfirmDelete() {
    if (!recordToDelete) return;

    setRecords((previousRecords) =>
      previousRecords.filter(
        (record) => record.id !== recordToDelete.id
      )
    );

    setRecordToDelete(null);
  }

  function handleCloseDelete() {
    setRecordToDelete(null);
  }

  const totalPages = Math.ceil(
    records.length / recordsPerPage
  );

  const currentRecords = records.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="body-metrics-page">

      <Sidebar />

      <main className="body-metrics-main">
        <div className="body-metrics-container">

          <PageHeader
            eyebrow="YOUR FITNESS JOURNEY"
            title="Body"
            highlight="Metrics"
            description="Track your measurements. See your progress. Keep improving."
          />

          <section
            className="body-metrics-grid"
            aria-label="Body measurement logs"
          >

            <BodyMetricAddCard
              onClick={handleOpenCreate}
            />

            {currentRecords.map((record) => (
              <BodyMetricDisplayCard
                key={record.id}
                record={record}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}

          </section>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

        </div>
      </main>

      {isModalOpen && (
        <Suspense>
          <BodyMetricModal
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

export default BodyMetrics;
