import { useEffect, useMemo, useState } from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import "../../styles/dashboard/Metrics.css";

const BODY_METRICS_KEY = "atlas_body_metrics";
const MEAL_LOGS_KEY = "atlas_daily_meal_logs";

// Helpers

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function normalizeDate(value) {
  if (!value) return "";

  const raw = String(value).trim().slice(0, 10);

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return raw;
  }

  const dmy = raw.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);

  if (dmy) {
    const [, day, month, year] = dmy;

    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return "";
}

function formatDisplayDate(date) {
  if (!date) return "";

  const normalized = normalizeDate(date);

  if (!normalized) return date;

  const [year, month, day] = normalized.split("-");

  const formatted = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );

  return formatted.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function getMealDate(log) {
  if (log.date === "new") {
    return normalizeDate(log.createdAt);
  }

  return normalizeDate(log.date);
}

function getConsumedCalories(log) {
  let total = 0;

  (log?.meals || []).forEach((meal) => {
    (meal.foods || []).forEach((food) => {
      total += Number(food.calories) || 0;
    });
  });

  return total;
}

function formatNumber(value) {
  return Number(value).toLocaleString("en-US", {
    maximumFractionDigits: 1,
  });
}

// Chart Tooltip

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="metric-chart-tooltip">
      <span>{data.fullDate}</span>
      <strong>{formatNumber(data.weight)} kg</strong>
    </div>
  );
}

// Body Metrics

function Metrics() {
  const [bodyRecords, setBodyRecords] = useState([]);
  const [mealLogs, setMealLogs] = useState([]);

  useEffect(() => {
    function refreshData() {
      setBodyRecords(readStorage(BODY_METRICS_KEY));
      setMealLogs(readStorage(MEAL_LOGS_KEY));
    }

    refreshData();

    window.addEventListener("focus", refreshData);
    window.addEventListener("storage", refreshData);
    window.addEventListener("visibilitychange", refreshData);

    return () => {
      window.removeEventListener("focus", refreshData);
      window.removeEventListener("storage", refreshData);
      window.removeEventListener("visibilitychange", refreshData);
    };
  }, []);

  // Bodyweight History

  const weightRecords = useMemo(() => {
    return bodyRecords
      .filter(
        (record) =>
          record.date &&
          record.weight !== "" &&
          record.weight !== null &&
          Number(record.weight) > 0
      )
      .sort(
        (a, b) =>
          normalizeDate(a.date).localeCompare(normalizeDate(b.date))
      )
      .map((record) => ({
        date: formatDisplayDate(record.date),

        fullDate: new Date(
          `${normalizeDate(record.date)}T00:00:00`
        ).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),

        weight: Number(record.weight),
      }));
  }, [bodyRecords]);

  const latestWeight =
    weightRecords.length > 0
      ? weightRecords[weightRecords.length - 1].weight
      : null;

  // Latest Body Fat

  const latestBodyFatRecord = useMemo(() => {
    return [...bodyRecords]
      .filter(
        (record) =>
          record.date &&
          record.bodyFat !== "" &&
          record.bodyFat !== null &&
          Number(record.bodyFat) >= 0
      )
      .sort(
        (a, b) =>
          normalizeDate(b.date).localeCompare(normalizeDate(a.date))
      )[0];
  }, [bodyRecords]);

  // Latest Height

  const latestHeightRecord = useMemo(() => {
    return [...bodyRecords]
      .filter(
        (record) =>
          record.date &&
          record.height !== "" &&
          record.height !== null &&
          Number(record.height) > 0
      )
      .sort(
        (a, b) =>
          normalizeDate(b.date).localeCompare(normalizeDate(a.date))
      )[0];
  }, [bodyRecords]);

  // Bmi Calculation

  const heightInMeters = latestHeightRecord
    ? Number(latestHeightRecord.height) / 100
    : null;

  const bmi =
    latestWeight !== null && heightInMeters
      ? latestWeight / (heightInMeters * heightInMeters)
      : null;

  const bmiCategory =
    bmi === null
      ? "--"
      : bmi < 18.5
        ? "Underweight"
        : bmi < 25
          ? "Normal"
          : bmi < 30
            ? "Overweight"
            : "Obese";

  const bmiPosition =
    bmi !== null
      ? Math.min(Math.max(((bmi - 15) / 25) * 100, 0), 100)
      : 0;

  // Latest Meal Log

  const latestMealLog = useMemo(() => {
    return [...mealLogs]
      .filter((log) => getMealDate(log))
      .sort((a, b) => {
        const dateDifference = getMealDate(b).localeCompare(
          getMealDate(a)
        );

        if (dateDifference !== 0) {
          return dateDifference;
        }

        return String(b.updatedAt || b.createdAt || "").localeCompare(
          String(a.updatedAt || a.createdAt || "")
        );
      })[0] || null;
  }, [mealLogs]);

  // Latest Calories And Target

  const latestCalories = latestMealLog
    ? getConsumedCalories(latestMealLog)
    : 0;

  const calorieTarget = Number(
    latestMealLog?.targets?.calories
  ) || null;

  const remainingCalories =
    calorieTarget !== null
      ? Math.max(calorieTarget - latestCalories, 0)
      : null;

  const caloriePercentage =
    calorieTarget && calorieTarget > 0
      ? Math.min((latestCalories / calorieTarget) * 100, 100)
      : 0;

  // Jsx

  return (
    <section className="metrics">

      <div className="metrics-heading">
        <span>BODY METRICS</span>
      </div>

      <div className="metrics-layout">

        {/* BODYWEIGHT CARD */}

        <div className="metric-weight-card">

          <span className="metric-label">BODYWEIGHT</span>

          <div className="weight-value">
            <strong>
              {latestWeight !== null
                ? formatNumber(latestWeight)
                : "--"}
            </strong>

            <span>KG</span>
          </div>

          <div className="metric-weight-chart">

            {weightRecords.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weightRecords}
                  margin={{
                    top: 12,
                    right: 12,
                    left: 4,
                    bottom: 0,
                  }}
                >

                  <defs>
                    <linearGradient
                      id="bodyWeightGradient"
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
                    hide
                  />

                  <YAxis
                    domain={["auto", "auto"]}
                    tick={{
                      fill: "var(--text2)",
                      fontSize: 11,
                    }}
                    axisLine={false}
                    tickLine={false}
                    width={35}
                  />

                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{
                      stroke: "var(--text2)",
                      strokeDasharray: "3 4",
                      strokeOpacity: 0.4,
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="weight"
                    stroke="var(--primary)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    fill="url(#bodyWeightGradient)"
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: "var(--primary)",
                      stroke: "var(--card)",
                      strokeWidth: 2,
                    }}
                    isAnimationActive={false}
                  />

                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="metric-empty-state">
                <span>◇</span>
                <p>Your bodyweight history will appear here.</p>
              </div>
            )}

          </div>

        </div>

        {/* DAILY CALORIES CARD */}

        <div className="metric-small-card metric-calories-card">

          <span className="metric-label">DAILY CALORIES</span>

          <div className="calories-centered-value">
            <strong>{formatNumber(latestCalories)}</strong>

            <span>
              / {calorieTarget !== null
                ? formatNumber(calorieTarget)
                : "--"} KCAL
            </span>
          </div>

        </div>

        {/* BODY FAT CARD */}

        <div className="metric-small-card">

          <span className="metric-label">BODY FAT</span>

          <div className="small-value">
            <strong>
              {latestBodyFatRecord
                ? formatNumber(latestBodyFatRecord.bodyFat)
                : "--"}
            </strong>

            <span>%</span>
          </div>

          {latestBodyFatRecord && (
            <span className="body-fat-date">
              LAST LOGGED:{" "}
              {formatDisplayDate(latestBodyFatRecord.date)}
            </span>
          )}

        </div>

        <div className="metric-bmi-card">

          <div className="bmi-left">
            <strong>{bmi !== null ? bmi.toFixed(1) : "--"}</strong>
            <span>BODY MASS INDEX</span>
          </div>

          <div className="bmi-divider"></div>

          <div className="bmi-right">

            <span className="bmi-category">{bmiCategory}</span>

            <div className="bmi-scale-section">
              <div className="bmi-scale">
                <div
                  className="bmi-scale-marker"
                  style={{ left: `${bmiPosition}%` }}
                />
              </div>

              <div className="bmi-scale-labels">
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
              </div>
            </div>

            <span className="bmi-info">
              HEIGHT · {latestHeightRecord
                ? `${latestHeightRecord.height} CM`
                : "NOT RECORDED"}
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Metrics;