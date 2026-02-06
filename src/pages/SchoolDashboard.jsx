import { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/school-dashboard.css";
import StudentList from "../components/StudentList";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function SchoolDashboard() {
  const [students, setStudents] = useState([]);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, [refresh]);

  // compute quick stats
  const total = students.length;
  const attendance = students.length ? Math.round((students.filter(s => s.present).length / students.length) * 100) : 0;
  const newAdmissions = students.filter(s => {
    // assume added within last 30 days based on id timestamp if present
    if (!s.createdAt) return false;
    const days = (Date.now() - s.createdAt) / (1000 * 60 * 60 * 24);
    return days <= 30;
  }).length;

  // build enrollment per class chart
  const classes = {};
  students.forEach(s => {
    const cls = s.className || "Unknown";
    classes[cls] = (classes[cls] || 0) + 1;
  });

  const barData = {
    labels: Object.keys(classes),
    datasets: [
      {
        label: "Students per Class",
        data: Object.values(classes),
        backgroundColor: "#06385a",
      },
    ],
  };

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Enrollment Trend",
        data: [12, 19, 3, 5, 2, total || 1],
        borderColor: "#00d4ff",
        backgroundColor: "rgba(0,212,255,0.2)",
        fill: true,
      },
    ],
  };

  return (
    <div className="school-page page">
      <div className="dashboard-header">
        <h1>School Dashboard</h1>
        <div className="quick-actions">
          <button onClick={() => { localStorage.removeItem('students'); setRefresh(r => r+1); }}>Clear Students</button>
          <button onClick={() => setRefresh(r => r+1)}>Refresh</button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-value">{total}</p>
        </div>

        <div className="stat-card">
          <h3>New Admissions (30d)</h3>
          <p className="stat-value">{newAdmissions}</p>
        </div>

        <div className="stat-card">
          <h3>Attendance</h3>
          <p className="stat-value">{attendance}%</p>
        </div>

        <div className="stat-card">
          <h3>Active Classes</h3>
          <p className="stat-value">{Object.keys(classes).length}</p>
        </div>
      </div>

      <div className="panels">
        <div className="panel">
          <h3>Enrollment by Class</h3>
          <Bar data={barData} />
        </div>

        <div className="panel">
          <h3>Enrollment Trend</h3>
          <Line data={lineData} />
        </div>
      </div>

      <div className="bottom-row">
        <div className="panel wide">
          <h3>Recent Students</h3>
          <StudentList refresh={refresh} showActions={false} showAdd={false} />
        </div>

        <div className="panel small">
          <h3>Quick Notes</h3>
          <div className="card">
            <p>No notes yet. You can add a simple notes component later.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
