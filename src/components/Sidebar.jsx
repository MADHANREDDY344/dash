import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const baseMenuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/school", label: "School", icon: "🏫" },
    { path: "/students", label: "Students", icon: "👥" },
    { path: "/staff", label: "Staff", icon: "👩‍🏫" },
    { path: "/analytics", label: "Analytics", icon: "📈" },
    { path: "/attendance", label: "Attendance", icon: "✓" },
  ];
  const bottomMenuItems = [
    { path: "/settings", label: "Settings", icon: "⚙️" },
    { path: "/profile", label: "Profile", icon: "👤" }
  ];

  const menuItems = [...baseMenuItems, ...bottomMenuItems];

  const isActive = (path) => location.pathname === path;

  return (
    <div className={collapsed ? "sidebar collapsed" : "sidebar"}>
      
      {/* Brand */}
      <div className="brand premium">
        <div className="logo" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2l2.5 3.5L18 4l1.5 4 2.5-1-1 5-6 4-6-4-1-5L6.5 4 9.5 5.5 12 2z" fill="white" opacity="0.95"/>
            <circle cx="7" cy="17" r="2" fill="rgba(255,255,255,0.15)" />
            <circle cx="17" cy="17" r="2" fill="rgba(255,255,255,0.15)" />
          </svg>
        </div>
        <span className="name">SchoolHub</span>
      </div>

      {/* Toggle Button */}
        {/* Toggle removed - always expanded */}
      

      {/* Menu */}
      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={isActive(item.path) ? "active" : ""}
              title={item.label}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>

              {/* notifications removed intentionally */}
            </Link>
          </li>
        ))}
      </ul>

      <div className="spacer"></div>

      {/* Footer */}
      <div className="footer">
        <span>v1.0</span>
      </div>
    </div>
  );
}
