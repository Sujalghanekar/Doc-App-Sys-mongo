import React, { useEffect, useState } from "react";
import {
  FaSignOutAlt,
  FaUsers,
  FaPlus,
  FaUserMd,
  FaCalendarAlt,
  FaUser,
  FaBars,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getLoggedUser } from "../api/userAPI";
import { toast } from "react-toastify";

// pages
import Profile from "../components/Profile";
import Appointments from "../components/Appointments";
import CreateAppointment from "../components/CreateAppointment";
import DoctorsList from "../components/AdminDoctorRequests";
import UsersList from "../components/UsersList";
import ApplyDoctor from "../components/ApplyDoctor";
import AdminDoctorRequests from "../components/AdminDoctorRequests";
import DoctorAppointments from "../components/DoctorAppointments";
import PatientAppointments from "../components/PatientAppointments";

const DashboardNavbar = () => {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false); // ✅ MOBILE SIDEBAR
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  const fetchUser = async () => {
    try {
      const res = await getLoggedUser();
      if (res.data.success) setUser(res.data.user);
    } catch {
      toast.error("Session expired. Please login again.");
      localStorage.removeItem("token");
      navigate("/", { replace: true });
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // ================= CONTENT RENDER =================
  const renderContent = () => {
    if (!user) return <p className="p-4">Loading...</p>;

    switch (activePage) {
      case "profile":
        return <Profile />;

      case "appointments":
        if (user.role === "Doctor") {
          return <DoctorAppointments user={user} />;
        }
        if (user.role === "Patient") {
          return <PatientAppointments />;
        }
        return <Appointments user={user} />; // Admin

      case "create-appointment":
        return <CreateAppointment />;

      case "doctors":
        return <DoctorsList />;

      case "users":
        return <UsersList />;

      case "apply-doctor":
        return <ApplyDoctor />;

      case "doctor-requests":
        return <AdminDoctorRequests />;

      default:
        return (
          <div className="p-4">
            <h4>Welcome {user.name} 👋</h4>
            <p className="text-muted">Select an option from sidebar</p>
          </div>
        );
    }
  };

  // ================= MENU CLICK =================
  const handleMenuClick = (page) => {
    setActivePage(page);
    setSidebarOpen(false); // ✅ close sidebar on mobile
  };

  return (
    <div className="dashboard-layout">

      {/* ===== MOBILE TOGGLE ===== */}
      <button
        className="sidebar-toggle d-md-none"
        onClick={() => setSidebarOpen(true)}
      >
        <FaBars />
      </button>

      {/* ===== OVERLAY ===== */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ===== SIDEBAR ===== */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* HEADER */}
        <div className="sidebar-header">
          <div className="avatar">{user?.name?.charAt(0)}</div>
          <h6 className="username">{user?.name}</h6>
          <span className="role">{user?.role}</span>
        </div>

        {/* MENU */}
        <ul className="nav flex-column sidebar-menu">

          {user?.role === "Admin" && (
            <>
              <MenuBtn label="Profile" icon={<FaUser />} active={activePage === "profile"} onClick={() => handleMenuClick("profile")} />
              <MenuBtn label="Appointments" icon={<FaCalendarAlt />} active={activePage === "appointments"} onClick={() => handleMenuClick("appointments")} />
              <MenuBtn label="All Doctors" icon={<FaUserMd />} active={activePage === "doctors"} onClick={() => handleMenuClick("doctors")} />
              <MenuBtn label="All Users" icon={<FaUsers />} active={activePage === "users"} onClick={() => handleMenuClick("users")} />
              <MenuBtn label="Create Appointment" icon={<FaPlus />} active={activePage === "create-appointment"} onClick={() => handleMenuClick("create-appointment")} />
              <MenuBtn label="Doctor Requests" icon={<FaUserMd />} active={activePage === "doctor-requests"} onClick={() => handleMenuClick("doctor-requests")} />
            </>
          )}

          {user?.role === "Doctor" && (
            <>
              <MenuBtn label="Profile" icon={<FaUser />} active={activePage === "profile"} onClick={() => handleMenuClick("profile")} />
              <MenuBtn label="Appointments" icon={<FaCalendarAlt />} active={activePage === "appointments"} onClick={() => handleMenuClick("appointments")} />
            </>
          )}

          {user?.role === "Patient" && (
            <>
              <MenuBtn label="My Profile" icon={<FaUser />} active={activePage === "profile"} onClick={() => handleMenuClick("profile")} />
              <MenuBtn label="Book Appointment" icon={<FaPlus />} active={activePage === "create-appointment"} onClick={() => handleMenuClick("create-appointment")} />
              <MenuBtn label="My Appointments" icon={<FaCalendarAlt />} active={activePage === "appointments"} onClick={() => handleMenuClick("appointments")} />
              <MenuBtn label="Apply as Doctor" icon={<FaUserMd />} active={activePage === "apply-doctor"} onClick={() => handleMenuClick("apply-doctor")} />
            </>
          )}
        </ul>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <MenuBtn
            label="Logout"
            icon={<FaSignOutAlt />}
            danger
            onClick={handleLogout}
          />
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="dashboard-content">{renderContent()}</main>
    </div>
  );
};

// ================= MENU BUTTON =================
const MenuBtn = ({ label, icon, onClick, danger, active }) => (
  <li className="nav-item">
    <button
      onClick={onClick}
      className={`sidebar-btn ${danger ? "danger" : ""} ${active ? "active" : ""}`}
    >
      {icon && <span className="icon">{icon}</span>}
      <span>{label}</span>
    </button>
  </li>
);

export default DashboardNavbar;
