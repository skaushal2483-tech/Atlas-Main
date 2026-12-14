import "../../styles/bodyMetrics/BodyMetricAddCard.css";

function BodyMetricAddCard({ onClick }) {
  return (
    <button
      type="button"
      className="body-metric-add-card"
      onClick={onClick}
      aria-label="Add body measurements"
    >
      <span
        className="body-metric-add-card-icon"
        aria-hidden="true"
      >
        +
      </span>

      <span className="body-metric-add-card-title">
        ADD LOG
      </span>

      <span className="body-metric-add-card-description">
        Record your body measurements
      </span>
    </button>
  );
}

export default BodyMetricAddCard;