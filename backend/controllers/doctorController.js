const Doctor = require('../models/doctorModel')
const User = require('../models/userModel')

// ================= APPLY DOCTOR =================
const applyDoctor = async (req, res) => {
  try {
    const { specialization, experience, fees } = req.body
    const userId = req.user.id

    const alreadyApplied = await Doctor.findOne({ userId })

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        msg: 'Doctor request already submitted'
      })
    }

    const newDoctor = await Doctor.create({
      specialization,
      experience,
      fees,
      userId
    })

    res.status(201).json({
      success: true,
      msg: 'Doctor applied successfully',
      doctor: newDoctor
    })
  } catch (error) {
    console.log('APPLY DOCTOR ERROR 👉', error)
    res.status(500).json({
      success: false,
      msg: 'Server Error',
      error: error.message
    })
  }
}

// ================= DOCTOR STATUS (ADMIN) =================
const docStatus = async (req, res) => {
  try {
    const { DoctorID } = req.params

    const doctor = await Doctor.findById(DoctorID)

    if (!doctor) {
      return res.status(404).json({
        success: false,
        msg: 'Doctor not found'
      })
    }

    doctor.status = 'approved'
    await doctor.save()

    await User.findByIdAndUpdate(doctor.userId, {
      role: 'Doctor'
    })

    res.status(200).json({
      success: true,
      msg: 'Doctor approved successfully'
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ================= GET ALL PENDING REQUESTS =================
const getAllDoctorRequests = async (req, res) => {
  try {
    const doctors = await Doctor.find({ status: 'pending' })
      .populate('userId', 'name email')

    res.status(200).json({
      success: true,
      doctors
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ================= REJECT DOCTOR =================
const rejectDoctor = async (req, res) => {
  try {
    const { DoctorID } = req.params

    const doctor = await Doctor.findById(DoctorID)

    if (!doctor) {
      return res.status(404).json({
        success: false,
        msg: 'Doctor request not found'
      })
    }

    doctor.status = 'rejected'
    await doctor.save()

    res.status(200).json({
      success: true,
      msg: 'Doctor request rejected'
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

// ================= OPTIONAL / PLACEHOLDER =================
const getDoctorInfo = (req, res) => {
  res.status(200).json({ success: true, msg: 'Doctor info fetched' })
}

const updateDoctor = (req, res) => {
  res.status(200).json({ success: true, msg: 'Doctor updated' })
}

const deleteDoctor = (req, res) => {
  res.status(200).json({ success: true, msg: 'Doctor deleted' })
}

module.exports = {
  applyDoctor,
  docStatus,
  getDoctorInfo,
  updateDoctor,
  deleteDoctor,
  getAllDoctorRequests,
  rejectDoctor
}
