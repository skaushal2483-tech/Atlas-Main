import { useEffect, useState } from "react";

import "../../styles/bodyMetrics/BodyMetricModal.css";

const getInitialForm = (record) => ({
  weight: record?.weight ?? "",
  height: record?.height ?? "",
  bodyFat: record?.bodyFat ?? "",
  biceps: record?.biceps ?? "",
  waist: record?.waist ?? "",
  thighs: record?.thighs ?? "",
  date: record?.date || "",
});

function BodyMetricModal({
  isOpen,
  onClose,
  onSave,
  record = null,
}) {
  const [form, setForm] = useState(() =>
    getInitialForm(record)
  );

  const [error, setError] = useState("");

  // Reset form whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(record));
      setError("");
    }
  }, [isOpen, record]);

  // Escape key and body scroll handling
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose?.();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  // Validate and save measurements
  function handleSubmit(event) {
    event.preventDefault();

    const measurementFields = [
      "weight",
      "height",
      "bodyFat",
      "biceps",
      "waist",
      "thighs",
    ];

    const hasMeasurement = measurementFields.some(
      (field) => form[field] !== ""
    );

    if (!hasMeasurement) {
      setError("Please enter at least one measurement.");
      return;
    }

    if (!form.date) {
      setError("Please select a measurement date.");
      return;
    }

    for (const field of measurementFields) {
      if (form[field] === "") continue;

      const value = Number(form[field]);

      if (!Number.isFinite(value) || value <= 0) {
        setError("Please enter valid positive measurements.");
        return;
      }

      if (field === "bodyFat" && value > 100) {
        setError("Body fat cannot be greater than 100%.");
        return;
      }

      if (field === "height" && value > 300) {
        setError("Height cannot be greater than 300 cm.");
        return;
      }
    }

    onSave?.({
      ...(record?.id ? { id: record.id } : {}),

      weight:
        form.weight === "" ? "" : Number(form.weight),

      height:
        form.height === "" ? "" : Number(form.height),

      bodyFat:
        form.bodyFat === "" ? "" : Number(form.bodyFat),

      biceps:
        form.biceps === "" ? "" : Number(form.biceps),

      waist:
        form.waist === "" ? "" : Number(form.waist),

      thighs:
        form.thighs === "" ? "" : Number(form.thighs),

      date: form.date,
    });
  }

  return (
    <div className="body-metric-modal-overlay">

      <section
        className="body-metric-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="body-metric-modal-title"
      >

        {/* Header */}
        <div className="body-metric-modal-header">

          <div className="body-metric-modal-heading">

            <span className="body-metric-modal-eyebrow">
              YOUR FITNESS JOURNEY
            </span>

            <h2 id="body-metric-modal-title">
              {record
                ? "Edit Measurements"
                : "Log Measurements"}
            </h2>

          </div>

          <button
            type="button"
            className="body-metric-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <form
          className="body-metric-modal-form"
          onSubmit={handleSubmit}
        >

          {/* Bodyweight */}
          <div className="body-metric-modal-field">
            <input
              name="weight"
              type="number"
              placeholder="Bodyweight (kg)"
              aria-label="Bodyweight in kilograms"
              value={form.weight}
              onChange={handleChange}
              min="0.1"
              step="any"
            />
          </div>

          {/* Height */}
          <div className="body-metric-modal-field">
            <input
              name="height"
              type="number"
              placeholder="Height (cm)"
              aria-label="Height in centimeters"
              value={form.height}
              onChange={handleChange}
              min="1"
              max="300"
              step="any"
            />
          </div>

          {/* Body Fat */}
          <div className="body-metric-modal-field">
            <input
              name="bodyFat"
              type="number"
              placeholder="Body Fat (%)"
              aria-label="Body fat percentage"
              value={form.bodyFat}
              onChange={handleChange}
              min="0.1"
              max="100"
              step="any"
            />
          </div>

          {/* Biceps */}
          <div className="body-metric-modal-field">
            <input
              name="biceps"
              type="number"
              placeholder="Biceps (in)"
              aria-label="Biceps in inches"
              value={form.biceps}
              onChange={handleChange}
              min="0.1"
              step="any"
            />
          </div>

          {/* Waist */}
          <div className="body-metric-modal-field">
            <input
              name="waist"
              type="number"
              placeholder="Waist (in)"
              aria-label="Waist in inches"
              value={form.waist}
              onChange={handleChange}
              min="0.1"
              step="any"
            />
          </div>

          {/* Thighs */}
          <div className="body-metric-modal-field">
            <input
              name="thighs"
              type="number"
              placeholder="Thighs (in)"
              aria-label="Thighs in inches"
              value={form.thighs}
              onChange={handleChange}
              min="0.1"
              step="any"
            />
          </div>

          {/* Date */}
          <div className="body-metric-modal-field">
            <input
              name="date"
              type="date"
              aria-label="Measurement date"
              value={form.date}
              onChange={handleChange}
              max={new Date().toISOString().slice(0, 10)}
              required
            />
          </div>

          {/* Validation Error */}
          {error && (
            <p
              className="body-metric-modal-error"
              role="alert"
            >
              {error}
            </p>
          )}

          {/* Save Button */}
          <div className="body-metric-modal-actions">

            <button
              type="submit"
              className="body-metric-modal-save"
            >
              {record
                ? "SAVE CHANGES"
                : "SAVE MEASUREMENTS"}
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default BodyMetricModal;