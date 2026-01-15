import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const AdminDoctorRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH PENDING REQUESTS =================
  const fetchRequests = async () => {
    try {
      const res = await axiosInstance.get("/doctor/pending");
      if (res.data.success) {
        setRequests(res.data.doctors);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch doctor requests");
    } finally {
      setLoading(false);
    }
  };

  // ================= APPROVE DOCTOR =================
  const approveDoctor = async (doctorId) => {
    try {
      const res = await axiosInstance.patch(`/doctor/approve/${doctorId}`);
      if (res.data.success) {
        toast.success("Doctor request approved ✅");
        setRequests((prev) => prev.filter((doc) => doc._id !== doctorId));
      } else {
        toast.error(res.data.msg || "Approval failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ================= REJECT DOCTOR =================
  const rejectDoctor = async (doctorId) => {
    try {
      const res = await axiosInstance.patch(`/doctor/reject/${doctorId}`);
      if (res.data.success) {
        toast.info("Doctor request rejected ❌");
        setRequests((prev) => prev.filter((doc) => doc._id !== doctorId));
      } else {
        toast.error(res.data.msg || "Reject failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2">Loading doctor requests...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Pending Doctor Requests</h4>
        </div>

        <div className="card-body">
          {requests.length === 0 ? (
            <div className="alert alert-info text-center mb-0">
              No pending doctor requests
            </div>
          ) : (
            <div className="row">
              {requests.map((doc) => (
                <div className="col-md-6 mb-4" key={doc._id}>
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body">
                      <h5 className="card-title mb-3">
                        {doc.userId?.name}
                        <span className="badge bg-warning text-dark ms-2">
                          {doc.status}
                        </span>
                      </h5>

                      <p className="mb-1">
                        <strong>Email:</strong> {doc.userId?.email}
                      </p>
                      <p className="mb-1">
                        <strong>Specialization:</strong> {doc.specialization}
                      </p>
                      <p className="mb-1">
                        <strong>Experience:</strong> {doc.experience} years
                      </p>
                      <p className="mb-3">
                        <strong>Fees:</strong> ₹{doc.fees}
                      </p>

                      <div className="d-flex justify-content-between">
                        <button
                          className="btn btn-success w-50 me-2"
                          onClick={() => approveDoctor(doc._id)}
                        >
                          Approve
                        </button>

                        <button
                          className="btn btn-outline-danger w-50"
                          onClick={() => rejectDoctor(doc._id)}
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDoctorRequests;
