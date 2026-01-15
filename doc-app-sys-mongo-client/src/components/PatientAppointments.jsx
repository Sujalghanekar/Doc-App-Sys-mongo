import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaUserMd, FaClock, FaTimes } from "react-icons/fa";
import {
  getMyAppointments,
  deleteAppointment,
} from "../api/appointmentAPI";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH APPOINTMENTS =================
  const fetchAppointments = async () => {
    try {
      const res = await getMyAppointments();
      if (res.data?.success) {
        setAppointments(res.data.appointments);
      }
    } catch (error) {
      toast.error("Failed to load my appointments");
    } finally {
      setLoading(false);
    }
  };

  // ================= CANCEL APPOINTMENT =================
  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      await deleteAppointment(id);

      // Remove cancelled appointment from UI
      setAppointments((prev) =>
        prev.filter((app) => app._id !== id)
      );

      toast.success("Appointment cancelled successfully");
    } catch (error) {
      toast.error("Failed to cancel appointment");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center py-5">
        <div className="spinner-border text-primary" />
        <p className="mt-3 fw-semibold">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 px-lg-5 py-4">
      {/* ===== HEADER ===== */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">My Appointments</h2>
        <p className="text-muted mb-0">
          Your appointment history
        </p>
      </div>

      {appointments.length === 0 ? (
        <div className="alert alert-info text-center">
          You have no appointments
        </div>
      ) : (
        <div className="card shadow-sm border-0 rounded-4 p-2">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>
                  <FaUserMd className="me-2 text-success" />
                  Doctor
                </th>
                <th>
                  <FaClock className="me-2 text-secondary" />
                  Date & Time
                </th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((app) => (
                <tr key={app._id}>
                  <td className="fw-semibold">
                    {app.doctorId?.name || "—"}
                  </td>

                  <td className="text-muted">
                    {new Date(app.dateTime).toLocaleString()}
                  </td>

                  <td>
                    <span className={`status-badge ${app.status}`}>
                      {app.status}
                    </span>
                  </td>

                  <td>
                    {app.status === "pending" ? (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleCancel(app._id)}
                      >
                        <FaTimes className="me-1" />
                        Cancel
                      </button>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PatientAppointments;
