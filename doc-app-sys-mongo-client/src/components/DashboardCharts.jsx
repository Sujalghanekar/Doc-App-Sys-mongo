import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const DashboardCharts = ({ stats }) => {
  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h6>Appointments Status</h6>
        <Pie
          data={{
            labels: ["Pending", "Accepted", "Cancelled"],
            datasets: [
              {
                data: [
                  stats.pending,
                  stats.accepted,
                  stats.cancelled,
                ],
                backgroundColor: ["#f59e0b", "#16a34a", "#dc2626"],
              },
            ],
          }}
        />
      </div>

      <div className="chart-card">
        <h6>Appointments Overview</h6>
        <Bar
          data={{
            labels: ["Total", "Pending", "Accepted", "Cancelled"],
            datasets: [
              {
                label: "Appointments",
                data: [
                  stats.total,
                  stats.pending,
                  stats.accepted,
                  stats.cancelled,
                ],
                backgroundColor: "#4f46e5",
              },
            ],
          }}
        />
      </div>
    </div>
  );
};

export default DashboardCharts;
