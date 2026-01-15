import { useEffect, useRef, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import {
  FaEnvelope,
  FaEdit,
  FaCamera,
  FaUser,
} from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [editData, setEditData] = useState({ name: "", email: "" });
  const fileRef = useRef();

  const fetchProfile = async () => {
    try {
      const res = await axiosInstance.get("/user/me");
      if (res.data.success) {
        setUser(res.data.user);
        setEditData({
          name: res.data.user.name,
          email: res.data.user.email,
        });
      }
    } catch {
      toast.error("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpload = async (file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const res = await axiosInstance.post("/user/upload-profile", formData);
      if (res.data.success) {
        toast.success("Profile image updated successfully");
        setUser((prev) => ({ ...prev, image: res.data.image }));
      }
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (!user) return <div className="text-center py-5">Loading...</div>;

  return (
    <div className="profile-page p-4">

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold mb-1">My Profile</h2>
        <p className="text-muted mb-0">
          Manage your personal information
        </p>
      </div>

      <div className="row g-4">

        {/* LEFT PROFILE CARD */}
        <div className="col-lg-4 col-md-5">
          <div className="card shadow-lg border-0 rounded-4 h-100">
            <div className="card-body text-center">

              <div
                className="profile-avatar-wrapper mb-3"
                onClick={() => fileRef.current.click()}
              >
                <img
                  src={
                    user.image
                      ? `http://localhost:7004/uploads/${user.image}`
                      : "https://via.placeholder.com/160"
                  }
                  alt="profile"
                  className="profile-avatar"
                />
                <div className="avatar-overlay">
                  <FaCamera />
                </div>
              </div>

              <input
                type="file"
                hidden
                ref={fileRef}
                onChange={(e) => handleUpload(e.target.files[0])}
              />

              <h5 className="fw-bold mb-1">{user.name}</h5>
              <span className="badge rounded-pill bg-primary px-3 mb-3">
                {user.role}
              </span>

              <div className="d-flex justify-content-center align-items-center gap-2 text-muted">
                <FaEnvelope />
                <span>{user.email}</span>
              </div>

              {uploading && (
                <small className="d-block mt-2 text-muted">
                  Uploading image...
                </small>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-lg-8 col-md-7 d-flex flex-column gap-4">

          {/* INFO CARD */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white fw-semibold border-0">
              <FaUser className="me-2 text-primary" />
              Personal Information
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-sm-6 mb-3">
                  <small className="text-muted">Name</small>
                  <p className="fw-semibold mb-0">{user.name}</p>
                </div>
                <div className="col-sm-6 mb-3">
                  <small className="text-muted">Email</small>
                  <p className="fw-semibold mb-0">{user.email}</p>
                </div>
                <div className="col-sm-6">
                  <small className="text-muted">Role</small>
                  <p className="fw-semibold mb-0">{user.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* EDIT CARD */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white fw-semibold border-0">
              <FaEdit className="me-2 text-primary" />
              Edit Profile
            </div>

            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    className="form-control"
                    value={editData.email}
                    onChange={(e) =>
                      setEditData({ ...editData, email: e.target.value })
                    }
                  />
                </div>

                <div className="col-12 text-end">
                  <button className="btn btn-primary px-4">
                    <FaEdit className="me-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
