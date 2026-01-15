import { useEffect, useState } from "react";
import {
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../api/appointmentAPI";
import { toast } from "react-toastify";
import {
  FaUserInjured,
  FaClock,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8); // ✅ FIXED 8 PER PAGE
  const [actionLoading, setActionLoading] = useState(null);

  // ================= FETCH APPOINTMENTS =================
  const fetchAppointments = async () => {
    try {
      const res = await getDoctorAppointments();
      if (res.data?.success) {
        setAppointments(res.data.appointments);
      }
    } catch {
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // ================= UPDATE STATUS =================
  const handleStatus = async (id, status) => {
    try {
      setActionLoading(id);
      const res = await updateAppointmentStatus(id, status);
      if (res.data.success) {
        toast.success(`Appointment ${status}`);
        fetchAppointments();
      }
    } catch {
      toast.error("Action failed");
    } finally {
      setActionLoading(null);
    }
  };

  // ================= PAGINATION =================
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

      {/* ===== HEADER ===== */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">My Appointments</h2>
        <p className="text-muted mb-0">
          Manage your appointment requests
        </p>
      </div>

      {appointments.length === 0 ? (
        <div className="alert alert-info text-center">
          No appointments found
        </div>
      ) : (
        <>
          {/* ===== TABLE ===== */}
          <div className="card shadow-sm border-0 rounded-4 p-2">
            <table className="table appointments-table align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th>
                    <FaUserInjured className="me-2 text-primary" />
                    Patient
                  </th>
                  <th>
                    <FaClock className="me-2 text-secondary" />
                    Date & Time
                  </th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {paginatedAppointments.map((app) => (
                  <tr key={app._id}>
                    <td className="fw-semibold">
                      {app.createdBy?.name}
                    </td>

                    <td className="text-muted">
                      {new Date(app.dateTime).toLocaleString()}
                    </td>

                    <td>
                      <span className={`status-badge ${app.status}`}>
                        {app.status}
                      </span>
                    </td>

                    <td className="text-center">

                      {/* PENDING */}
                      {app.status === "pending" && (
                        <>
                          <button
                            className="btn btn-sm btn-success me-2"
                            disabled={actionLoading === app._id}
                            onClick={() =>
                              handleStatus(app._id, "accepted")
                            }
                          >
                            <FaCheck />
                          </button>

                          <button
                            className="btn btn-sm btn-danger"
                            disabled={actionLoading === app._id}
                            onClick={() =>
                              handleStatus(app._id, "rejected")
                            }
                          >
                            <FaTimes />
                          </button>
                        </>
                      )}

                      {/* ACCEPTED → CANCEL */}
                      {app.status === "accepted" && (
                        <button
                          className="btn btn-sm btn-warning"
                          disabled={actionLoading === app._id}
                          onClick={() =>
                            handleStatus(app._id, "cancelled")
                          }
                        >
                          Cancel
                        </button>
                      )}

                      {/* REJECTED → PENDING */}
                      {app.status === "rejected" && (
                        <button
                          className="btn btn-sm btn-secondary"
                          disabled={actionLoading === app._id}
                          onClick={() =>
                            handleStatus(app._id, "pending")
                          }
                        >
                          Pending
                        </button>
                      )}

                      {/* CANCELLED */}
                      {app.status === "cancelled" && (
                        <span className="text-muted">—</span>
                      )}

                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* ===== PAGINATION ===== */}
          {totalPages > 1 && (
            <nav className="mt-4 d-flex justify-content-center">
              <ul className="pagination">

                <li
                  className={`page-item ${
                    currentPage === 1 && "disabled"
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      setCurrentPage(currentPage - 1)
                    }
                  >
                    Prev
                  </button>
                </li>

                {[...Array(totalPages)].map((_, i) => (
                  <li
                    key={i}
                    className={`page-item ${
                      currentPage === i + 1 && "active"
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() =>
                        setCurrentPage(i + 1)
                      }
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    currentPage === totalPages &&
                    "disabled"
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      setCurrentPage(currentPage + 1)
                    }
                  >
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

export default DoctorAppointments;
