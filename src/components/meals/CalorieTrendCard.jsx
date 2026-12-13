import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import "../../styles/meals/CalorieTrendCard.css";

const MEAL_KEY = "atlas_daily_meal_logs";

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${day}-${month}-${date.getFullYear()}`;
}

// Normalize stored dates to DD-MM-YYYY
function normalizeDate(value) {
  if (!value) return "";

  const raw = String(value).trim().slice(0, 10);

  // YYYY-MM-DD → DD-MM-YYYY
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [year, month, day] = raw.split("-");
    return `${day}-${month}-${year}`;
  }

  // Already DD-MM-YYYY
  if (/^\d{1,2}-\d{1,2}-\d{4}$/.test(raw)) {
    const [day, month, year] = raw.split("-");
    return `${day.padStart(2, "0")}-${month.padStart(2, "0")}-${year}`;
  }

  return "";
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const { fullDate, calories } = payload[0].payload;

  return (
    <div className="calorie-chart-tooltip">
      <span>{fullDate}</span>
      <strong>{calories.toLocaleString()} kcal</strong>
    </div>
  );
}

function CalorieTrendCard() {
  const [mealLogs, setMealLogs] = useState([]);

  useEffect(() => {
    const refreshLogs = () => {
      try {
        const logs = JSON.parse(
          localStorage.getItem(MEAL_KEY) || "[]"
        );

        setMealLogs(Array.isArray(logs) ? logs : []);
      } catch {
        setMealLogs([]);
      }
    };

    refreshLogs();

    window.addEventListener("focus", refreshLogs);
    window.addEventListener("storage", refreshLogs);

    return () => {
      window.removeEventListener("focus", refreshLogs);
      window.removeEventListener("storage", refreshLogs);
    };
  }, []);

  // Last 28 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const calorieData = Array.from({ length: 28 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (27 - index));

    const fullDate = formatDate(date);

    const calories = mealLogs.reduce((total, log) => {
      const logDate =
        log.date === "new"
          ? formatDate(new Date(log.createdAt))
          : normalizeDate(log.date);

      if (logDate !== fullDate) return total;

      return (
        total +
        (log.meals || []).reduce(
          (mealTotal, meal) =>
            mealTotal +
            (meal.foods || []).reduce(
              (foodTotal, food) =>
                foodTotal + (Number(food.calories) || 0),
              0
            ),
          0
        )
      );
    }, 0);

    return {
      date: date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      }),
      fullDate,
      calories: Math.round(calories),
    };
  });

  // Summary statistics
  const loggedDays = calorieData.filter(
    (day) => day.calories > 0
  );

  const totalCalories = loggedDays.reduce(
    (total, day) => total + day.calories,
    0
  );

  const averageCalories = loggedDays.length
    ? Math.round(totalCalories / loggedDays.length)
    : 0;

  const highestDay = calorieData.reduce(
    (highest, day) =>
      day.calories > highest.calories ? day : highest,
    { calories: 0, fullDate: "--" }
  );

  return (
    <section className="calorie-trend-card">

      {/* HEADER */}
      <div className="calorie-trend-top">
        <div className="calorie-trend-heading">
          <span className="calorie-trend-eyebrow">
            FUEL YOUR PROGRESS
          </span>

          <h2>
            Calorie <span>Intake</span>
          </h2>

          <p>
            Track your daily calorie intake over time.
          </p>
        </div>

        <div className="calorie-trend-period">
          LAST 28 DAYS
        </div>
      </div>

      {/* SUMMARY */}
      <div className="calorie-trend-stats">

        <div className="calorie-trend-stat">
          <span>TOTAL CALORIES</span>

          <strong>
            {totalCalories.toLocaleString()}{" "}
            <small>kcal</small>
          </strong>
        </div>

        <div className="calorie-trend-stat">
          <span>DAILY AVERAGE</span>

          <strong>
            {averageCalories.toLocaleString()}{" "}
            <small>kcal</small>
          </strong>
        </div>

        <div className="calorie-trend-stat">
          <span>HIGHEST INTAKE</span>

          <strong>
            {highestDay.calories.toLocaleString()}{" "}
            <small>kcal</small>
          </strong>

          {highestDay.calories > 0 && (
            <small className="calorie-trend-stat-date">
              {highestDay.fullDate}
            </small>
          )}
        </div>

      </div>

      {/* CHART */}
      <div className="calorie-trend-chart-wrapper">

        {totalCalories > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={calorieData}
              margin={{
                top: 15,
                right: 15,
                left: 5,
                bottom: 5,
              }}
            >

              <defs>
                <linearGradient
                  id="calorieGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--primary)"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="var(--primary)"
                    stopOpacity={0.01}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="4 5"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                tick={false}
                axisLine={{
                  stroke: "var(--border)",
                }}
                tickLine={false}
              />

              <YAxis
                domain={[0, "auto"]}
                tick={{
                  fill: "var(--text2)",
                  fontSize: 10,
                }}
                axisLine={false}
                tickLine={false}
                width={55}
              />

              <Tooltip content={<CustomTooltip />} />

              <Area
                type="monotone"
                dataKey="calories"
                stroke="var(--primary)"
                strokeWidth={3}
                fill="url(#calorieGradient)"
                activeDot={{
                  r: 6,
                  stroke: "var(--card)",
                  strokeWidth: 3,
                  fill: "var(--primary)",
                }}
                isAnimationActive={false}
              />

            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="calorie-trend-empty">
            <span>◇</span>

            <p>
              Your calorie intake will appear here once you start logging meals.
            </p>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <div className="calorie-trend-footer">
        <span>LAST 28 DAYS</span>

        <span>
          {loggedDays.length} of 28 days logged
        </span>
      </div>

    </section>
  );
}

export default CalorieTrendCard;