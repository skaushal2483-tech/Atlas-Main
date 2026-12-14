import { NavLink, Link, useLocation } from "react-router-dom";

import "../../styles/shared/Sidebar.css";

function Sidebar() {
  const location = useLocation();

  const isCartPage = location.pathname === "/cart";
  const isPRPage = location.pathname === "/pr";

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Link to="/" aria-label="Go to ATLAS home">
          <img src="/images/atlasLogo_Crimson.png" alt="ATLAS" />
        </Link>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive || isPRPage ? "active" : ""
          }
        >
          {isPRPage ? "PRs" : "Dashboard"}
        </NavLink>

        <NavLink to="/community">Community</NavLink>
        <NavLink to="/exercises">Exercises</NavLink>
        <NavLink to="/workouts">Workouts</NavLink>
        <NavLink to="/meals">Meals</NavLink>

        <NavLink
          to="/store"
          className={({ isActive }) =>
            isActive || isCartPage ? "active" : ""
          }
        >
          {isCartPage ? "Cart" : "Store"}
        </NavLink>
        <NavLink to="/body-metrics">Metrics</NavLink>
        <NavLink to="/progress">Progress</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
