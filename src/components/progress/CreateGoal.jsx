import { useState } from "react";
import "../../styles/progress/CreateGoal.css";

function CreateGoal({ onCreate, onClose }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Weight",
    metric: "",
    unit: "kg",
    startValue: "",
    targetValue: "",
    startDate: "",
  });

  const [showCategory, setShowCategory] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newGoal = {
      id: Date.now(),
      ...formData,
      startValue: Number(formData.startValue),
      targetValue: Number(formData.targetValue),
      currentValue: Number(formData.startValue),
      progress: 0,
      status: "active",
      createdAt: new Date().toISOString(),
      logs: [],
    };

    onCreate(newGoal);
    onClose();
  }

  return (
    <div className="create-goal-overlay" onClick={onClose}>
      <div
        className="create-goal-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="create-goal-header">
  <span>SET YOUR TARGET</span>
  <h2>Create a Goal</h2>
  <p>Define what you want to achieve.</p>
</div>

        <form onSubmit={handleSubmit}>
          <div className="create-goal-field">
            <label>GOAL TITLE</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Reach my target weight"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="create-goal-row">
            <div className="create-goal-field">
              <label>CATEGORY</label>

              <div className="goal-category-dropdown">
                <button
                  type="button"
                  className="goal-category-trigger"
                  onClick={() => setShowCategory(!showCategory)}
                >
                  {formData.category}
                  <span>▾</span>
                </button>

                {showCategory && (
                  <div className="goal-category-menu">
                    {[
                      "Weight",
                      "Strength",
                      "Endurance",
                      "Body Measurements",
                      "Nutrition",
                      "Other",
                    ].map((category) => (
                      <button
                        type="button"
                        key={category}
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            category,
                          }));
                          setShowCategory(false);
                        }}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="create-goal-field">
              <label>METRIC</label>
              <input
                type="text"
                name="metric"
                placeholder="e.g. Body Weight"
                value={formData.metric}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="create-goal-field">
            <label>UNIT</label>
            <input
              type="text"
              name="unit"
              placeholder="e.g. kg, cm, reps"
              value={formData.unit}
              onChange={handleChange}
              required
            />
          </div>

          <div className="create-goal-row">
            <div className="create-goal-field">
              <label>STARTING VALUE</label>
              <input
                type="text"
                inputMode="decimal"
                name="startValue"
                value={formData.startValue}
                onChange={handleChange}
                placeholder="e.g. 80"
                required
              />
            </div>

            <div className="create-goal-field">
              <label>TARGET VALUE</label>
              <input
                type="text"
                inputMode="decimal"
                name="targetValue"
                value={formData.targetValue}
                onChange={handleChange}
                placeholder="e.g. 75"
                required
              />
            </div>
          </div>

          <div className="create-goal-field">
            <label>START DATE</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="create-goal-actions">
            <button
              type="button"
              className="create-goal-cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="create-goal-submit">
              Create Goal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateGoal;
