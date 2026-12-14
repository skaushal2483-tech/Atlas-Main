import { useEffect, useState, lazy, Suspense } from "react";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";

import GoalOverview from "../components/progress/GoalOverview";
import GoalCard from "../components/progress/GoalCard";
import ProgressLog from "../components/progress/ProgressLog";
import GoalHistory from "../components/progress/GoalHistory";

const DeleteConfirmModal = lazy(
  () => import("../components/shared/DeleteConfirmModal")
);

const CreateGoal = lazy(
  () => import("../components/progress/CreateGoal")
);

import "../styles/progress/Progress.css";

const GOALS_KEY = "atlas_progress_goals";

function getGoals() {
  try {
    const savedGoals = JSON.parse(
      localStorage.getItem(GOALS_KEY) || "[]"
    );

    return Array.isArray(savedGoals) ? savedGoals : [];
  } catch {
    return [];
  }
}

function calculateProgress(start, current, target) {
  if (start === target) {
    return current === target ? 100 : 0;
  }

  const progress =
    ((current - start) / (target - start)) * 100;

  return Math.min(100, Math.max(0, Math.round(progress)));
}

function Progress() {
  const [goals, setGoals] = useState(getGoals);
  const [showCreateGoal, setShowCreateGoal] = useState(false);
  const [goalToDelete, setGoalToDelete] = useState(null);

  useEffect(() => {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  }, [goals]);

  function handleCreateGoal(newGoal) {
    setGoals((prev) => [...prev, newGoal]);
  }

  function handleAddLog(log) {
    setGoals((prev) =>
      prev.map((goal) => {
        if (String(goal.id) !== String(log.goalId)) {
          return goal;
        }

        const newProgress = calculateProgress(
          Number(goal.startValue),
          Number(log.value),
          Number(goal.targetValue)
        );

        const completed = newProgress >= 100;

        return {
          ...goal,
          currentValue: log.value,
          progress: newProgress,
          status: completed ? "completed" : "active",
          completedAt: completed
            ? goal.completedAt || log.date
            : null,
          logs: [
            ...(goal.logs || []),
            {
              value: log.value,
              date: log.date,
            },
          ],
        };
      })
    );
  }

  const activeGoals = goals.filter(
    (goal) => goal.status !== "completed"
  );

  function handleDeleteGoal(goalId) {
    const goal = goals.find(
      (item) => String(item.id) === String(goalId)
    );

    if (!goal) return;

    setGoalToDelete(goal);
  }

  function handleConfirmDelete() {
    if (!goalToDelete) return;

    setGoals((previousGoals) =>
      previousGoals.filter(
        (goal) => String(goal.id) !== String(goalToDelete.id)
      )
    );

    setGoalToDelete(null);
  }

  function handleCloseDelete() {
    setGoalToDelete(null);
  }

  return (
    <div className="progress-page">
      <Sidebar />

      <main className="progress-main">
        <div className="progress-container">

          {/* PAGE HEADER */}
          <PageHeader
            eyebrow="EVERY STEP COUNTS"
            title="Track Your"
            highlight="Progress."
            description="Set meaningful goals, track your improvements, and keep moving forward."
          />

          {/* GOAL OVERVIEW */}
          <GoalOverview goals={goals} />

          <div className="progress-divider" />

          {/* YOUR GOALS */}
          <section className="progress-goals">
            <div className="progress-section-heading">
              <div>
                <span>STAY FOCUSED</span>
                <h2>Your Goals</h2>
              </div>

              <button
                className="progress-create-btn"
                onClick={() => setShowCreateGoal(true)}
              >
                + Create Goal
              </button>
            </div>

            {activeGoals.length === 0 ? (
              <div className="progress-empty">
                <h3>No active goals yet</h3>
                <p>
                  Create your first goal and start tracking
                  your fitness journey.
                </p>
              </div>
            ) : (
              <div className="progress-goals-grid">
                {activeGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
              </div>
            )}
          </section>

          <div className="progress-divider" />

          {/* PROGRESS LOGGING */}
          <ProgressLog
            goals={goals}
            onAddLog={handleAddLog}
          />

          <div className="progress-divider" />

          {/* GOAL HISTORY */}
          <GoalHistory goals={goals} />

        </div>
      </main>

      {showCreateGoal && (
        <Suspense>
          <CreateGoal
            onCreate={handleCreateGoal}
            onClose={() => setShowCreateGoal(false)}
          />
        </Suspense>
      )}

      {goalToDelete && (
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

export default Progress;