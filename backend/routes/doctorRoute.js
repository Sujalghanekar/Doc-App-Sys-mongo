const express = require('express')
const { auth, admin } = require('../middlewares/authMiddleware')
const doctorController = require('../controllers/doctorController')

const router = express.Router()

// ================= APPLY FOR DOCTOR (PATIENT) =================
router.post(
  '/apply',
  auth,
  doctorController.applyDoctor
)

// ================= APPROVE DOCTOR (ADMIN) =================
// status change + user role update
router.patch(
  '/approve/:DoctorID',
  auth,
  admin,
  doctorController.docStatus
)

// ================= GET ALL PENDING DOCTOR REQUESTS (ADMIN) =================
router.get(
  '/pending',
  auth,
  admin,
  doctorController.getAllDoctorRequests
)

// ================= REJECT DOCTOR (ADMIN) =================
router.patch(
  '/reject/:DoctorID',
  auth,
  admin,
  doctorController.rejectDoctor
)

module.exports = router
