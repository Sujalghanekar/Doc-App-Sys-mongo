import React, { useState, useEffect } from "react";
import { getDoctorList } from "../api/userAPI";
import { saveAppointment } from "../api/appointmentAPI";
import { toast } from "react-toastify";
import {
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaPlusCircle,
} from "react-icons/fa";

const CreateAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [dateInput, setDateInput] = useState("");
  const [timeInput, setTimeInput] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [loading, setLoading] = useState(false);

  // ⏰ FIXED TIME SLOTS
  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ];

  // 👨‍⚕️ Fetch Doctors
  const fetchDoctors = async () => {
    try {
      const res = await getDoctorList();
      if (res.data.success) {
        setDoctors(res.data.doctors);
      }
    } catch {
      toast.error("Failed to load doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // 📌 Submit Appointment
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!dateInput || !timeInput || !doctorId) {
      toast.error("Please select date, time & doctor");
      return;
    }

    try {
      setLoading(true);

      const dateTime = new Date(`${dateInput}T${timeInput}`);

      const res = await saveAppointment({ dateTime, doctorId });

      if (res.data.success) {
        toast.success("Appointment created successfully ✅");
        setDateInput("");
        setTimeInput("");
        setDoctorId("");
      } else {
        toast.error(res.data.msg || "Appointment not created");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center py-4">
      <div
        className="card shadow-lg border-0 rounded-4 w-100"
        style={{ maxWidth: 520 }}
      >
        {/* HEADER */}
        <div className="card-header bg-white border-0 text-center py-4">
          <div className="icon-circle bg-primary text-white mx-auto mb-2">
            <FaPlusCircle size={22} />
          </div>
          <h4 className="fw-bold mb-1">Create Appointment</h4>
          <p className="text-muted small mb-0">
            Book an appointment with a doctor
          </p>
        </div>

        {/* BODY */}
        <div className="card-body px-4 pb-4">
          <form onSubmit={handleSubmit} noValidate>
            {/* DATE */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Select Date
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaCalendarAlt />
                </span>
                <input
                  type="date"
                  className="form-control"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>

            {/* TIME */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Select Time
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaClock />
                </span>
                <select
                  className="form-select"
                  value={timeInput}
                  onChange={(e) => setTimeInput(e.target.value)}
                >
                  <option value="">-- Select Time --</option>
                  {timeSlots.map((time, index) => (
                    <option key={index} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* DOCTOR */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Select Doctor
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <FaUserMd />
                </span>
                <select
                  className="form-select"
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                >
                  <option value="">-- Select Doctor --</option>
                  {doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Creating...
                </>
              ) : (
                "Create Appointment"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAppointment;
