const express = require('express')
const appointmentController = require('../controllers/appointmentController')
const { auth, doctor, admin } = require('../middlewares/authMiddleware')

const router = express.Router()

// ================= CREATE APPOINTMENT (PATIENT) =================
router.post(
  '/create',
  auth,
  appointmentController.createAppointment
)

// ================= UPDATE STATUS BY DOCTOR =================
router.patch(
  '/status/:ID',
  auth,
  doctor,
  appointmentController.statusUpdateByDoctor
)

// ================= UPDATE APPOINTMENT =================
router.put(
  '/update/:ID',
  auth,
  appointmentController.updateAppointment
)

// ================= DELETE APPOINTMENT =================
router.delete(
  '/delete/:ID',
  auth,
  appointmentController.deleteAppointment
)

// ================= GET APPOINTMENTS BY USER =================
router.get(
  '/my-appointments',
  auth,
  appointmentController.getAppointmentsByUser
)

// ================= GET APPOINTMENTS OF DOCTOR =================
router.get(
  '/doctor-appointments',
  auth,
  doctor,
  appointmentController.showAppointmentsOfDoctor
)

// ================= GET ALL APPOINTMENTS (ADMIN) =================
router.get(
  '/all',
  auth,
  admin,
  appointmentController.getAllAppointments
)

// ================= GET APPOINTMENTS (ROLE BASED - OPTIONAL SAFE) =================
router.get(
  '/appointments',
  auth,
  appointmentController.getAllAppointments
)


module.exports = router
