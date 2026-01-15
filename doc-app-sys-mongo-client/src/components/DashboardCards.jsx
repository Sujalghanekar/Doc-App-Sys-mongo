import {
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

const DashboardCards = ({ stats }) => {
  return (
    <div className="dashboard-cards">
      <Card
        title="Total Appointments"
        value={stats.total}
        icon={<FaCalendarAlt />}
        color="primary"
      />
      <Card
        title="Pending"
        value={stats.pending}
        icon={<FaClock />}
        color="warning"
      />
      <Card
        title="Accepted"
        value={stats.accepted}
        icon={<FaCheckCircle />}
        color="success"
      />
      <Card
        title="Cancelled"
        value={stats.cancelled}
        icon={<FaTimesCircle />}
        color="danger"
      />
    </div>
  );
};

const Card = ({ title, value, icon, color }) => (
  <div className={`dash-card ${color}`}>
    <div className="icon">{icon}</div>
    <div className="card-text">
      <h6>{title}</h6>
      <h3>{value}</h3>
    </div>
  </div>
);

export default DashboardCards;
