import { Routes, Route } from "react-router-dom";
import Layout from "./Layout.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import Staff from "./pages/Staff.jsx";
import Analytics from "./pages/Analytics.jsx";
import Attendance from "./pages/Attendance.jsx";
import Settings from "./pages/Settings.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import SchoolDashboard from "./pages/SchoolDashboard.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="staff" element={<Staff />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="school" element={<SchoolDashboard />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
