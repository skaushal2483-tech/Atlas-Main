import "../../styles/progress/GoalOverview.css";

function GoalOverview({ goals = [] }) {
  const totalGoals = goals.length;

  const completedGoals = goals.filter(
    (goal) => goal.status === "completed"
  ).length;

  const activeGoals = totalGoals - completedGoals;

  const overallProgress =
    totalGoals > 0
      ? Math.round(
          goals.reduce(
            (total, goal) => total + (Number(goal.progress) || 0),
            0
          ) / totalGoals
        )
      : 0;

  const cards = [
    {
      label: "TOTAL GOALS",
      value: totalGoals,
    },
    {
      label: "ACTIVE GOALS",
      value: activeGoals,
    },
    {
      label: "COMPLETED GOALS",
      value: completedGoals,
    },
    {
      label: "OVERALL PROGRESS",
      value: `${overallProgress}%`,
    },
  ];

  return (
    <section className="goal-overview">
      <div className="progress-section-heading">
        <div>
          <span>YOUR JOURNEY</span>
          <h2>Goal Overview</h2>
        </div>
      </div>

      <div className="goal-overview-grid">
        {cards.map((card) => (
          <div className="goal-overview-card" key={card.label}>
            <span className="goal-overview-label">
              {card.label}
            </span>
            <h3>{card.value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GoalOverview;