import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Community from "./pages/Community";
import Auth from "./pages/Authentication";
import Exercises from "./pages/Exercises";
import WorkoutLogger from "./pages/WorkoutLogger";
import Meals from "./pages/MealLog";
import PR from "./pages/PersonalRecordsPage";
import DailyMealLog from "./pages/DailyMealLog";
import Settings from "./pages/Settings";
import Store from "./pages/Store"
import Cart from "./pages/Cart"
import Progress from "./pages/Progress";
import BodyMetrics from "./pages/BodyMetrics";
import ProtectedRoute from "./components/authentication/ProtectedRoute";
import { ThemeContext } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";

function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("atlasTheme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    localStorage.setItem("atlasTheme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <CartProvider>
      <ThemeContext.Provider value={{ isDark, setIsDark }}>
        <BrowserRouter>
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
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeContext.Provider>
    </CartProvider>
  );
}

export default App;