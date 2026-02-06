import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/analytics.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Analytics() {
  const barData = {
    labels: ["1st", "2nd", "3rd", "4th", "5th"],
    datasets: [
      {
        label: "Students Count",
        data: [45, 39, 50, 30, 22],
        backgroundColor: "#06385a",
      },
    ],
  };

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Attendance (%)",
        data: [91, 93, 90, 95, 97],
        borderColor: "#0a4b7c",
        fill: false,
      },
    ],
  };

  const pieData = {
    labels: ["Male", "Female"],
    datasets: [
      {
        data: [60, 40],
        backgroundColor: ["#06385a", "#0a4b7c"],
      },
    ],
  };

  return (
    <div className="analytics-page">
      <h1>Analytics Dashboard</h1>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Students by Class</h3>
          <Bar data={barData} />
        </div>

        <div className="chart-card">
          <h3>Attendance Trend</h3>
          <Line data={lineData} />
        </div>

        <div className="chart-card">
          <h3>Gender Ratio</h3>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}
