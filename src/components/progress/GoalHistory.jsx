import "../../styles/progress/GoalHistory.css";

function GoalHistory({ goals = [] }) {
  const completedGoals = goals.filter(
    (goal) => goal.status === "completed"
  );

  return (
    <section className="goal-history">

      <div className="progress-section-heading">
        <div>
          <span>LOOK HOW FAR YOU'VE COME</span>
          <h2>Goal History</h2>
        </div>
      </div>

      {completedGoals.length === 0 ? (
        <div className="goal-history-empty">
          <div className="goal-history-empty-icon">✓</div>

          <h3>Your achievements will appear here</h3>

          <p>
            Complete your goals and come back to see how far
            you've progressed.
          </p>
        </div>
      ) : (
        <div className="goal-history-list">

          {completedGoals.map((goal) => (
            <article
              className="goal-history-card"
              key={goal.id}
            >

              {/* ATLAS ACHIEVEMENT BADGE */}
              <div className="goal-history-badge">
                <img
                  src="images/atlas-badge.png"
                  alt="Atlas achievement badge"
                />
              </div>

              {/* CATEGORY */}
              <span className="goal-history-category">
                {goal.category}
              </span>

              {/* GOAL TITLE */}
              <h3 className="goal-history-title">
                {goal.title}
              </h3>

              {/* ACHIEVED VALUES */}
              <div className="goal-history-values">
                <strong>
                  {goal.startValue} {goal.unit}
                </strong>

                <span>→</span>

                <strong>
                  {goal.currentValue} {goal.unit}
                </strong>
              </div>

              {/* COMPLETION DATE */}
              <div className="goal-history-footer">
                <span>GOAL COMPLETED</span>

                <strong>
                  {goal.completedAt
                    ? new Date(goal.completedAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )
                    : "Achieved"}
                </strong>
              </div>

            </article>
          ))}

        </div>
      )}

    </section>
  );
}

export default GoalHistory;