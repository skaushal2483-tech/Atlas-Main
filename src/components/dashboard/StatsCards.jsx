import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import "../../styles/dashboard/StatsCards.css";

const COLORS = [
  "var(--primary)",
  "#64748b",
  "#0d9488",
  "#d97706",
  "#8b5cf6",
  "#ec4899",
  "#0891b2",
];

const WORKOUT_KEY = "atlas_workout_logs";
const MEAL_KEY = "atlas_daily_meal_logs";

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
}

function getMealDate(log) {
  if (log.date === "new") {
    return formatDate(new Date(log.createdAt));
  }

  const raw = String(log.date || "").slice(0, 10);

  // Already DD-MM-YYYY
  if (/^\d{2}-\d{2}-\d{4}$/.test(raw)) {
    return raw;
  }

  // Convert YYYY-MM-DD to DD-MM-YYYY
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [year, month, day] = raw.split("-");
    return `${day}-${month}-${year}`;
  }

  return "";
}

function normalizeMuscle(value) {
  const muscle = String(value || "").trim();
  const aliases = {
    tricep: "Triceps",
    triceps: "Triceps",
    bicep: "Biceps",
    biceps: "Biceps",
    shoulder: "Shoulders",
    shoulders: "Shoulders",
    calf: "Calves",
    calves: "Calves",
  };

  return aliases[muscle.toLowerCase()] || muscle || "Other";
}

function EmptyState({ message }) {
  return (
    <div className="chart-empty-state">
      <span>◇</span>
      <p>{message}</p>
    </div>
  );
}

function ChartTooltip({ active, payload, unit }) {
  if (!active || !payload?.length) return null;

  const { date, value } = payload[0].payload;

  return (
    <div className="calorie-chart-tooltip">
      <span>{date}</span>
      <strong>{Number(value).toLocaleString()} {unit}</strong>
    </div>
  );
}

function SimpleLineChart({ data, dataKey, unit }) {
  const chartData = data.map((item) => ({
    date: item.date,
    value: item[dataKey],
  }));

  return (
    <div className="analytics-chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 12, right: 12, left: 4, bottom: 0 }}
        >
          <defs>
            <linearGradient id={`dashboard-${dataKey}-gradient`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.01} />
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
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
          />

          <YAxis
            allowDecimals={false}
            tick={{ fill: "var(--text2)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />

          <Tooltip
            content={<ChartTooltip unit={unit} />}
            cursor={{ stroke: "var(--text2)", strokeDasharray: "3 4", strokeOpacity: 0.3 }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="var(--primary)"
            strokeWidth={2.5}
            strokeLinecap="round"
            fill={`url(#dashboard-${dataKey}-gradient)`}
            connectNulls={false}
            dot={false}
            activeDot={{ r: 5, fill: "var(--primary)", stroke: "var(--card)", strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function SimpleDonutChart({ data, message }) {
  if (!data.some((item) => item.value > 0)) {
    return <EmptyState message={message} />;
  }

  return (
    <div className="analytics-donut">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            innerRadius="58%"
            outerRadius="78%"
            paddingAngle={3}
            stroke="none"
            isAnimationActive={false}
          >
            {data.map((item, index) => (
              <Cell key={item.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip
            formatter={(value, name) => [Number(value).toLocaleString(), name]}
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "9px",
              color: "var(--text)",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function AnalyticsGrid() {
  const [workouts, setWorkouts] = useState([]);
  const [mealLogs, setMealLogs] = useState([]);

  useEffect(() => {
    const refresh = () => {
      setWorkouts(readStorage(WORKOUT_KEY));
      setMealLogs(readStorage(MEAL_KEY));
    };

    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const dates = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Array.from({ length: 28 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (27 - index));

      return {
        fullDate: formatDate(date),
        date: date.toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
        }),
      };
    });
  }, []);

  const calorieData = useMemo(
    () =>
      dates.map((day) => {
        let calories = 0;

        mealLogs.forEach((log) => {
          if (getMealDate(log) !== day.fullDate) return;

          (log.meals || []).forEach((meal) => {
            (meal.foods || []).forEach((food) => {
              calories += Number(food.calories) || 0;
            });
          });
        });

        return {
          date: day.date,
          calories: calories > 0 ? Math.round(calories) : null,
        };
      }),
    [dates, mealLogs]
  );

  const totalCalories = calorieData.reduce(
    (sum, day) => sum + (day.calories || 0),
    0
  );

  const volumeData = useMemo(
    () =>
      dates.map((day) => {
        let volume = 0;

        workouts.forEach((workout) => {
          if (workout.date !== day.fullDate) return;

          (workout.exercises || []).forEach((exercise) => {
            (exercise.sets || []).forEach((set) => {
              volume += (Number(set.weight) || 0) * (Number(set.reps) || 0);
            });
          });
        });

        return {
          date: day.date,
          volume: volume > 0 ? Math.round(volume) : null,
        };
      }),
    [dates, workouts]
  );

  const totalVolume = volumeData.reduce(
    (sum, day) => sum + (day.volume || 0),
    0
  );

  const macroData = useMemo(() => {
    let protein = 0;
    let carbs = 0;
    let fats = 0;

    mealLogs.forEach((log) => {
      if (!dates.some((day) => day.fullDate === getMealDate(log))) return;

      (log.meals || []).forEach((meal) => {
        (meal.foods || []).forEach((food) => {
          protein += Number(food.protein) || 0;
          carbs += Number(food.carbs) || 0;
          fats += Number(food.fats) || 0;
        });
      });
    });

    return [
      { name: "Protein", value: Math.round(protein * 4) },
      { name: "Carbs", value: Math.round(carbs * 4) },
      { name: "Fats", value: Math.round(fats * 9) },
    ].filter((item) => item.value > 0);
  }, [dates, mealLogs]);

  const muscleData = useMemo(() => {
    const counts = {};

    workouts.forEach((workout) => {
      if (!dates.some((day) => day.fullDate === workout.date)) return;

      (workout.exercises || []).forEach((exercise) => {
        const muscle = normalizeMuscle(exercise.primaryMuscle);
        counts[muscle] = (counts[muscle] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [dates, workouts]);

  return (
    <section className="analytics-section">
      <div className="analytics-section-heading">
        <div>
          <span>YOUR PERFORMANCE</span>
          <h2>Fitness Analytics</h2>
          <p>A snapshot of your training and nutrition.</p>
        </div>

        <span className="analytics-period">LAST 28 DAYS</span>
      </div>

      <div className="analytics-grid">
        <article className="analytics-card">
          <div className="analytics-card-header">
            <span>DAILY CALORIE INTAKE</span>
            <h2>{totalCalories.toLocaleString()} <small>kcal</small></h2>
          </div>

          {totalCalories > 0 ? (
            <SimpleLineChart data={calorieData} dataKey="calories" unit="kcal" />
          ) : (
            <EmptyState message="Your calorie intake will appear here." />
          )}
        </article>

        <article className="analytics-card">
          <div className="analytics-card-header">
            <span>DAILY TRAINING VOLUME</span>
            <h2>{totalVolume.toLocaleString()} <small>kg</small></h2>
          </div>

          {totalVolume > 0 ? (
            <SimpleLineChart data={volumeData} dataKey="volume" unit="kg" />
          ) : (
            <EmptyState message="Your training volume will appear here." />
          )}
        </article>

        <article className="analytics-card">
          <div className="analytics-card-header">
            <span>MACRONUTRIENT BREAKDOWN</span>
            <h2>Nutrition Balance</h2>
          </div>

          <SimpleDonutChart
            data={macroData}
            message="Your macro breakdown will appear here."
          />
        </article>

        <article className="analytics-card">
          <div className="analytics-card-header">
            <span>MUSCLE GROUP DISTRIBUTION</span>
            <h2>Training Mix</h2>
          </div>

          <SimpleDonutChart
            data={muscleData}
            message="Your muscle distribution will appear here."
          />
        </article>
      </div>
    </section>
  );
}

export default AnalyticsGrid;
