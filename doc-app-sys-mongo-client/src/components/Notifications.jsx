import { FaBell } from "react-icons/fa";

const Notifications = ({ count }) => {
  return (
    <div className="notification-bell">
      <FaBell />
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  );
};

export default Notifications;
