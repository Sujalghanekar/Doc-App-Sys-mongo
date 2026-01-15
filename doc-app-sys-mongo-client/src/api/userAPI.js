import axiosInstance from "./axiosInstance";

// ================= REGISTER =================
export const registerUser = (data) => {
  return axiosInstance.post("/user/register", data);
};

// ================= LOGIN =================
export const loginUser = (data) => {
  return axiosInstance.post("/user/login", data);
};

// ================= GET LOGGED IN USER =================
export const getLoggedUser = () => {
  return axiosInstance.get("/user/me");
};

// ================= GET DOCTOR LIST =================
export const getDoctorList = () => {
  return axiosInstance.get("/user/doctors");
};
