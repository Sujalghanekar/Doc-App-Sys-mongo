import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await axiosInstance.get("/user/all");
      if (res.data.success) {
        setUsers(res.data.users);
      } else {
        toast.error(res.data.msg || "Failed to fetch users");
      }
    } catch (error) {
      toast.error("Unauthorized or server error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div
      className="container-fluid h-100"
      style={{ overflow: "hidden" }}   // 🔥 scroll blocked
    >
      {/* HEADER */}
      <div className="mb-3">
        <h2 className="fw-bold mb-0">All Users</h2>
        <small className="text-muted">
          Registered users overview
        </small>
      </div>

      {users.length === 0 ? (
        <div className="alert alert-info">
          No users found
        </div>
      ) : (
        <div
          className="row g-3"
          style={{
            maxHeight: "calc(100vh - 220px)", // 🔥 fits dashboard
            overflow: "hidden"
          }}
        >
          {users.slice(0, 8).map((user) => (   // 🔥 limit users shown
            <div
              className="col-xl-3 col-lg-4 col-md-6"
              key={user._id}
            >
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">

                  <h6 className="fw-bold mb-1">
                    {user.name}
                  </h6>

                  <p className="text-muted mb-2 small">
                    {user.email}
                  </p>

                  <span
                    className={`badge ${
                      user.role === "Admin"
                        ? "bg-danger"
                        : user.role === "Doctor"
                        ? "bg-success"
                        : "bg-primary"
                    }`}
                  >
                    {user.role}
                  </span>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllUsers;
