import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import {
  FaUserMd,
  FaBriefcase,
  FaRupeeSign,
  FaPaperPlane,
} from "react-icons/fa";

const ApplyDoctor = () => {
  const [formData, setFormData] = useState({
    specialization: "",
    experience: "",
    fees: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.specialization || !formData.experience || !formData.fees) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post("/user/apply-doctor", {
        specialization: formData.specialization,
        experience: Number(formData.experience),
        fees: Number(formData.fees),
      });

      if (res.data.success) {
        toast.success(res.data.msg || "Doctor request sent successfully");
        setFormData({ specialization: "", experience: "", fees: "" });
      } else {
        toast.error(res.data.msg || "Request failed");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.msg ||
          error.response?.data?.error ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center py-4">
      <div className="card shadow-lg border-0 rounded-4 p-4 w-100" style={{ maxWidth: 480 }}>
        
        {/* HEADER */}
        <div className="text-center mb-4">
          <div className="icon-circle bg-primary text-white mx-auto mb-2">
            <FaUserMd size={22} />
          </div>
          <h4 className="fw-bold mb-1">Apply as Doctor</h4>
          <p className="text-muted small">
            Submit your details for admin approval
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Specialization */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Specialization</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaUserMd />
              </span>
              <input
                type="text"
                className="form-control"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="e.g. Cardiologist"
                required
              />
            </div>
            <small className="text-muted">
              Mention your medical specialization
            </small>
          </div>

          {/* Experience */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Experience (Years)
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaBriefcase />
              </span>
              <input
                type="number"
                className="form-control"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                min="0"
                placeholder="e.g. 5"
                required
              />
            </div>
          </div>

          {/* Fees */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Consultation Fees (₹)
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaRupeeSign />
              </span>
              <input
                type="number"
                className="form-control"
                name="fees"
                value={formData.fees}
                onChange={handleChange}
                min="0"
                placeholder="e.g. 500"
                required
              />
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Applying...
              </>
            ) : (
              <>
                <FaPaperPlane className="me-2" />
                Apply Now
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyDoctor;
