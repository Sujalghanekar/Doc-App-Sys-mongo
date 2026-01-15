import { useEffect, useState } from "react";
import {
  getAllAppointments,
  getDoctorAppointments,
  getMyAppointments,
} from "../api/appointmentAPI";
import { toast } from "react-toastify";
import { FaUserInjured, FaUserMd, FaClock, FaInfoCircle } from "react-icons/fa";

const ROW_HEIGHT = 88;
const RESERVED_HEIGHT = 260;

const Appointments = ({ user }) => {   // ✅ USER AS PROP
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // ================= AUTO CALCULATE ROWS =================
  const calculateRows = () => {
    const viewportHeight = window.innerHeight;
    const availableHeight = viewportHeight - RESERVED_HEIGHT;
    const rows = Math.floor(availableHeight / ROW_HEIGHT);
    setItemsPerPage(rows > 0 ? rows : 3);
  };

  // ================= FETCH DATA =================
  const fetchData = async () => {
    try {
      let res;

      if (user.role === "Patient") {
        res = await getMyAppointments();
      } else if (user.role === "Doctor") {
        res = await getDoctorAppointments();
      } else {
        res = await getAllAppointments(); // Admin
      }

      if (res?.data?.success) {
        setAppointments(res.data.appointments);
      }
    } catch (error) {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  // 🔴 VERY IMPORTANT FIX
  useEffect(() => {
    if (user) {
      fetchData();
      calculateRows();
    }

    window.addEventListener("resize", calculateRows);
    return () => window.removeEventListener("resize", calculateRows);
  }, [user]); // ✅ WAIT FOR USER

  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  const totalPages = Math.ceil(appointments.length / itemsPerPage);

  const paginatedAppointments = appointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center py-5">
        <div className="spinner-border text-primary" />
        <p className="mt-3 fw-semibold">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 px-lg-5 py-4 appointments-ui">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Appointments</h2>
        <p className="text-muted mb-0">All scheduled appointments</p>
      </div>

      {appointments.length === 0 ? (
        <div className="alert alert-info text-center">
          No appointments found
        </div>
      ) : (
        <>
          <div className="card shadow-sm border-0 rounded-4 p-2">
            <table className="table align-middle mb-0 appointments-table">
              <thead className="table-light">
                <tr>
                  <th><FaUserInjured className="me-2 text-primary" />Patient</th>
                  <th><FaUserMd className="me-2 text-success" />Doctor</th>
                  <th><FaInfoCircle className="me-2 text-warning" />Status</th>
                  <th><FaClock className="me-2 text-secondary" />Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {paginatedAppointments.map((app) => (
                  <tr key={app._id}>
                    <td className="fw-semibold">
                      {app.patientId?.name || "—"}
                    </td>
                    <td>{app.doctorId?.name || "—"}</td>
                    <td>
                      <span className={`status-badge ${app.status}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="text-muted">
                      {new Date(app.dateTime).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <nav className="mt-4 d-flex justify-content-center">
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                  <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                    Prev
                  </button>
                </li>

                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 && "active"}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
                  <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
};

export default Appointments;
