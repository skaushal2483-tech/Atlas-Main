import { useState } from "react";
import "../../styles/progress/ProgressLog.css";

function ProgressLog({ goals = [], onAddLog }) {
  const activeGoals = goals.filter(
    (goal) => goal.status !== "completed"
  );

  const [goalId, setGoalId] = useState("");
  const [value, setValue] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [showGoals, setShowGoals] = useState(false);

  const selectedGoal = activeGoals.find(
    (goal) => String(goal.id) === String(goalId)
  );

  function handleSubmit(e) {
    e.preventDefault();

    if (!goalId || value === "") return;

    onAddLog({
      goalId,
      value: Number(value),
      date,
    });

    setValue("");
  }

  return (
    <section className="progress-log-section">
      <div className="progress-section-heading">
        <div>
          <span>KEEP MOVING FORWARD</span>
          <h2>Track Your Updates</h2>
        </div>
      </div>

      {activeGoals.length === 0 ? (
        <div className="progress-log-empty">
          <h3>No active goals yet</h3>
          <p>Create a goal first to start recording your progress.</p>
        </div>
      ) : (
        <form className="progress-log-form" onSubmit={handleSubmit}>
          <div className="progress-log-field">
            <label>SELECT GOAL</label>

            <div className="progress-goal-dropdown">
              <button
                type="button"
                className="progress-goal-trigger"
                onClick={() => setShowGoals(!showGoals)}
              >
                {selectedGoal?.title || "Choose a goal"}
                <span>▾</span>
              </button>

              {showGoals && (
                <div className="progress-goal-menu">
                  {activeGoals.map((goal) => (
                    <button
                      type="button"
                      key={goal.id}
                      onClick={() => {
                        setGoalId(String(goal.id));
                        setShowGoals(false);
                      }}
                    >
                      {goal.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="progress-log-field">
            <label>UPDATED VALUE</label>
            <input
              type="text"
              inputMode="decimal"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter your latest value"
              required
            />
          </div>

          <div className="progress-log-field">
            <label>DATE</label>
            <input
              type="date"
              value={date}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="progress-log-submit">
            Update
          </button>
        </form>
      )}
    </section>
  );
}

export default ProgressLog;
