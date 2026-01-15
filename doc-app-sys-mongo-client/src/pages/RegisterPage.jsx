import { useState } from "react";
import { registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(formData);
      if (res.data.success) {
        toast.success("Registration successful 🎉");
        navigate("/");
      } else {
        toast.error(res.data.msg || "Registration failed");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="login-bg d-flex align-items-center justify-content-center vh-100">
      <div className="card login-card shadow-lg">
        <div className="card-body p-4">

          <h3 className="text-center fw-bold mb-2">Create Account</h3>
          <p className="text-center text-muted mb-3">
            Register to continue
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <label className="form-label small fw-semibold">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label small fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label small fw-semibold">
                Contact Number
              </label>
              <input
                type="text"
                className="form-control"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Address</label>
              <textarea
                className="form-control"
                rows="2"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-gradient w-100">
              Register
            </button>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <span
                  className="text-primary fw-semibold"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/")}
                >
                  Login
                </span>
              </small>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
