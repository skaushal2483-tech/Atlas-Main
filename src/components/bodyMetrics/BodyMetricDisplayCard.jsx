import "../../styles/bodyMetrics/BodyMetricDisplayCard.css";

function BodyMetricDisplayCard({
  record,
  onEdit,
  onDelete,
}) {
  function handleDelete(event) {
    event.stopPropagation();
    onDelete?.(record.id);
  }

  const formattedDate = record.date
    ? new Date(`${record.date}T00:00:00`).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      )
    : "";

  return (
    <article
      className="body-metric-display-card"
      onClick={() => onEdit?.(record)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          onEdit?.(record);
        }
      }}
    >

      <button
        type="button"
        className="body-metric-display-card-delete"
        onClick={handleDelete}
        aria-label="Delete measurement log"
      >
        ×
      </button>

      <div className="body-metric-display-card-content">

        <span className="body-metric-display-card-label">
          BODY MEASUREMENTS
        </span>

        <div className="body-metric-display-card-date">
          {formattedDate}
        </div>

        <div className="body-metric-display-card-divider" />

        <div className="body-metric-primary-values">

          <div className="body-metric-primary-item">
            <span>BODYWEIGHT</span>

            <strong>
              {record.weight || "--"}
              <small>KG</small>
            </strong>
          </div>

          <div className="body-metric-primary-item">
            <span>BODY FAT</span>

            <strong>
              {record.bodyFat || "--"}
              <small>%</small>
            </strong>
          </div>

        </div>

        <div className="body-metric-display-card-divider" />

        <div className="body-metric-display-card-bottom">
          <p>MEASUREMENT LOG</p>
          <span>View details</span>
        </div>

      </div>

    </article>
  );
}

export default BodyMetricDisplayCard;