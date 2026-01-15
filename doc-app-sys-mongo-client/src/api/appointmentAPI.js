import axiosInstance from "./axiosInstance";

// ================= CREATE APPOINTMENT =================
export const saveAppointment = (data) => {
  return axiosInstance.post("/appointment/create", data);
};

// ================= UPDATE APPOINTMENT =================
export const updateAppointment = (id, data) => {
  return axiosInstance.put(`/appointment/update/${id}`, data);
};

// ================= DELETE APPOINTMENT =================
export const deleteAppointment = (id) => {
  return axiosInstance.delete(`/appointment/delete/${id}`);
};

// ================= GET MY APPOINTMENTS =================
export const getMyAppointments = () => {
  return axiosInstance.get("/appointment/my-appointments");
};

// ================= DOCTOR: GET APPOINTMENTS =================
export const getDoctorAppointments = () => {
  return axiosInstance.get("/appointment/doctor-appointments");
};

// ================= DOCTOR: UPDATE STATUS =================
export const updateAppointmentStatus = (id, status) => {
  return axiosInstance.patch(`/appointment/status/${id}`, { status });
};

// ================= ADMIN: GET ALL APPOINTMENTS =================
export const getAllAppointments = () => {
  return axiosInstance.get("/appointment/all");
};
