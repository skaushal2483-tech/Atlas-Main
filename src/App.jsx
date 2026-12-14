import { useEffect, useState, lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Community = lazy(() => import("./pages/Community"));
const Auth = lazy(() => import("./pages/Authentication"));
const Exercises = lazy(() => import("./pages/Exercises"));
const WorkoutLogger = lazy(() => import("./pages/WorkoutLogger"));
const Meals = lazy(() => import("./pages/MealLog"));
const PR = lazy(() => import("./pages/PersonalRecordsPage"));
const DailyMealLog = lazy(() => import("./pages/DailyMealLog"));
const Settings = lazy(() => import("./pages/Settings"));
const Store = lazy(() => import("./pages/Store"));
const Cart = lazy(() => import("./pages/Cart"));
const Progress = lazy(() => import("./pages/Progress"));
const BodyMetrics = lazy(() => import("./pages/BodyMetrics"));

import ProtectedRoute from "./components/authentication/ProtectedRoute";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("atlasTheme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    localStorage.setItem("atlasTheme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <BrowserRouter>
        <Suspense>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<Auth />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/community" element={<Community />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/workouts" element={<WorkoutLogger />} />
              <Route path="/meals" element={<Meals />} />
              <Route path="/meals/:date" element={<DailyMealLog />} />
              <Route path="/store" element={<Store />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/pr" element={<PR />} />
              <Route path="/progress" element={<Progress />} />
              <Route path="/body-metrics" element={<BodyMetrics />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route
              path="*"
              element={<Navigate to="/dashboard" replace />}
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}

export default App;