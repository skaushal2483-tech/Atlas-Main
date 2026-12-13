import "../../styles/progress/GoalCard.css";

function GoalCard({ goal, onDelete }) {
  const progress = Math.min(
    100,
    Math.max(0, Number(goal.progress) || 0)
  );

  const formattedDate = goal.startDate
    ? new Date(`${goal.startDate}T00:00:00`).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      )
    : "Not set";

  function handleDelete() {
    if (!onDelete) {
      console.error("Missing onDelete function for GoalCard");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${goal.title}"?`
    );

    if (confirmed) {
      onDelete(goal.id);
    }
  }

  return (
    <article className="goal-card">

      {/* CATEGORY */}
      <span className="goal-card-category">
        {goal.category}
      </span>

      {/* TITLE */}
      <h3 className="goal-card-title">
        {goal.title}
      </h3>

      {/* CURRENT VALUE */}
      <div className="goal-card-current">
        <span className="goal-card-label">
          CURRENT VALUE
        </span>

        <div className="goal-card-current-value">
          <strong>{goal.currentValue ?? goal.startValue}</strong>
          <span>{goal.unit}</span>
        </div>
      </div>

      {/* STARTING AND TARGET VALUES */}
      <div className="goal-card-values">

        <div className="goal-card-value">
          <span className="goal-card-label">
            STARTING VALUE
          </span>

          <strong>
            {goal.startValue} <small>{goal.unit}</small>
          </strong>
        </div>

        <div className="goal-card-value">
          <span className="goal-card-label">
            TARGET VALUE
          </span>

          <strong>
            {goal.targetValue} <small>{goal.unit}</small>
          </strong>
        </div>

      </div>

      {/* PROGRESS */}
      <div className="goal-card-progress">

        <span className="goal-card-label">
          GOAL PROGRESS
        </span>

        <strong className="goal-card-percentage">
          {progress}%
        </strong>

        <div
          className="goal-card-progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${goal.title} progress`}
        >
          <div
            className="goal-card-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      {/* FOOTER */}
      <div className="goal-card-footer">

        <span className="goal-card-date">
          Started {formattedDate}
        </span>

        <button
          type="button"
          className="goal-card-delete"
          onClick={handleDelete}
        >
          Delete
        </button>

      </div>

    </article>
  );
}

export default GoalCard;