import { useEffect, useState, lazy, Suspense } from "react";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";
import WorkoutStats from "../components/workouts/WorkoutStats";
import AddWorkoutCard from "../components/workouts/AddWorkoutCard";
import WorkoutCard from "../components/workouts/WorkoutCard";
import Pagination from "../components/shared/Pagination";

const DeleteConfirmModal = lazy(
  () => import("../components/shared/DeleteConfirmModal")
);

const WorkoutModal = lazy(
  () => import("../components/workouts/WorkoutModal")
);

import "../styles/workouts/WorkoutLogger.css";

const STORAGE_KEY = "atlas_workout_logs";

function WorkoutLogger() {
  const [workouts, setWorkouts] = useState([]);
  const [hasLoadedWorkouts, setHasLoadedWorkouts] = useState(false);

  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);
  const [workoutToEdit, setWorkoutToEdit] = useState(null);

  const [workoutToDelete, setWorkoutToDelete] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const workoutsPerPage = 11;

  useEffect(() => {
    try {
      const storedWorkouts = localStorage.getItem(STORAGE_KEY);

      if (storedWorkouts) {
        const parsedWorkouts = JSON.parse(storedWorkouts);

        if (Array.isArray(parsedWorkouts)) {
          setWorkouts(parsedWorkouts);
        }
      }
    } catch (error) {
      console.error("Failed to load workouts:", error);
    } finally {
      setHasLoadedWorkouts(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedWorkouts) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
    } catch (error) {
      console.error("Failed to save workouts:", error);
    }
  }, [workouts, hasLoadedWorkouts]);

  const handleOpenCreateModal = () => {
    setWorkoutToEdit(null);
    setIsWorkoutModalOpen(true);
  };

  const handleEditWorkout = (workout) => {
    setWorkoutToEdit(workout);
    setIsWorkoutModalOpen(true);
  };

  const handleCloseWorkoutModal = () => {
    setIsWorkoutModalOpen(false);
    setWorkoutToEdit(null);
  };

  const handleSaveWorkout = (savedWorkout) => {
    setWorkouts((previousWorkouts) => {
      const exists = previousWorkouts.some(
        (workout) => workout.id === savedWorkout.id
      );

      if (exists) {
        return previousWorkouts.map((workout) =>
          workout.id === savedWorkout.id ? savedWorkout : workout
        );
      }

      return [savedWorkout, ...previousWorkouts];
    });

    setCurrentPage(1);
    handleCloseWorkoutModal();
  };

  const handleDeleteWorkout = (workoutId) => {
    const workout = workouts.find(
      (item) => item.id === workoutId
    );

    if (!workout) return;

    setWorkoutToDelete(workout);
  };

  const handleConfirmDelete = () => {
    if (!workoutToDelete) return;

    setWorkouts((previousWorkouts) =>
      previousWorkouts.filter(
        (workout) => workout.id !== workoutToDelete.id
      )
    );

    if (workoutToEdit?.id === workoutToDelete.id) {
      handleCloseWorkoutModal();
    }

    setWorkoutToDelete(null);
  };

  const handleCloseDelete = () => {
    setWorkoutToDelete(null);
  };

  const getWorkoutTimestamp = (dateString) => {
    if (!dateString) return 0;

    let parsedDate;

    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
      const [day, month, year] = dateString.split("-").map(Number);
      parsedDate = new Date(year, month - 1, day);
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      const [year, month, day] = dateString.split("-").map(Number);
      parsedDate = new Date(year, month - 1, day);
    } else {
      parsedDate = new Date(dateString);
    }

    const timestamp = parsedDate.getTime();

    return Number.isNaN(timestamp) ? 0 : timestamp;
  };

  const sortedWorkouts = [...workouts].sort((a, b) => {
    const dateDifference =
      getWorkoutTimestamp(b.date) - getWorkoutTimestamp(a.date);

    if (dateDifference !== 0) return dateDifference;

    return (
      new Date(b.createdAt || 0).getTime() -
      new Date(a.createdAt || 0).getTime()
    );
  });

  const totalPages = Math.ceil(
    sortedWorkouts.length / workoutsPerPage
  );

  const currentWorkouts = sortedWorkouts.slice(
    (currentPage - 1) * workoutsPerPage,
    currentPage * workoutsPerPage
  );

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className="workout-logger-page">
      <Sidebar />

      <main className="workout-logger-main">
        <div className="workout-logger-container">

          <PageHeader
            eyebrow="YOUR FITNESS JOURNEY"
            title="Carry Your"
            highlight="Ambition."
            description="Every rep counts. Keep showing up."
          />

          <section className="workout-logger-overview">
            <WorkoutStats workouts={workouts} />
          </section>

          <section className="workout-logger-library">
            <div className="workout-logger-section-heading">
              <div>
                <span className="workout-logger-section-eyebrow">
                  YOUR TRAINING
                </span>

                <h2>Your Workout Library</h2>

                <p className="workout-logger-section-description">
                  Track your progress, one workout at a time.
                </p>
              </div>
            </div>

            <div className="workout-library-divider">
              <span className="workout-library-divider-accent" />
            </div>

            <div className="workout-logger-grid">
              <AddWorkoutCard onClick={handleOpenCreateModal} />

              {currentWorkouts.map((workout) => (
                <WorkoutCard
                  key={workout.id}
                  workout={workout}
                  onClick={handleEditWorkout}
                  onDelete={handleDeleteWorkout}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </section>
        </div>
      </main>

      {isWorkoutModalOpen && (
        <Suspense>
          <WorkoutModal
            isOpen={isWorkoutModalOpen}
            onClose={handleCloseWorkoutModal}
            onSave={handleSaveWorkout}
            workout={workoutToEdit}
          />
        </Suspense>
      )}

      {workoutToDelete && (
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

export default WorkoutLogger;
