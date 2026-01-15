const Appointment = require('../models/appointmentModel')
const User = require('../models/userModel')

/* ================= CREATE APPOINTMENT ================= */
const createAppointment = async (req, res) => {
  try {
    const { dateTime, doctorId } = req.body

    const appointment = await Appointment.create({
      dateTime,
      doctorId,
      patientId: req.user.id
    })

    res.status(201).json({
      success: true,
      msg: 'Appointment created successfully',
      appointment
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

/* ================= UPDATE STATUS BY DOCTOR ================= */
const statusUpdateByDoctor = async (req, res) => {
  try {
    const { ID } = req.params

    const appointment = await Appointment.findByIdAndUpdate(
      ID,
      {
        status: req.body.status,
        updatedBy: req.user.id
      },
      { new: true }
    )

    if (!appointment) {
      return res.status(404).json({ success: false, msg: 'Appointment not found' })
    }

    res.status(200).json({
      success: true,
      msg: 'Appointment status updated successfully',
      appointment
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

/* ================= UPDATE APPOINTMENT ================= */
const updateAppointment = async (req, res) => {
  try {
    const { ID } = req.params
    const { dateTime, doctorId } = req.body

    const appointment = await Appointment.findByIdAndUpdate(
      ID,
      {
        dateTime,
        doctorId,
        updatedBy: req.user.id
      },
      { new: true }
    )

    if (!appointment) {
      return res.status(404).json({ success: false, msg: 'Appointment not found' })
    }

    res.status(200).json({
      success: true,
      msg: 'Appointment updated successfully',
      appointment
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

/* ================= DELETE APPOINTMENT ================= */
const deleteAppointment = async (req, res) => {
  try {
    const { ID } = req.params

    const appointment = await Appointment.findByIdAndDelete(ID)

    if (!appointment) {
      return res.status(404).json({ success: false, msg: 'Appointment not found' })
    }

    res.status(200).json({
      success: true,
      msg: 'Appointment deleted successfully'
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

/* ================= GET APPOINTMENTS BY USER (PATIENT ONLY) ================= */
const getAppointmentsByUser = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user.id
    }).populate('doctorId', 'name email')

    
    res.status(200).json({
      success: true,
      appointments
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}


/* ================= GET APPOINTMENTS OF DOCTOR ================= */
const showAppointmentsOfDoctor = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctorId: req.user.id
    }).populate('patientId', 'name email')


    if (!appointments.length) {
      return res.status(404).json({ success: false, msg: 'No appointments found' })
    }

    res.status(200).json({ success: true, appointments })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

/* ================= GET ALL APPOINTMENTS (ADMIN) ================= */
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId', 'name email')
      .populate('doctorId', 'name email')

    res.status(200).json({
      success: true,
      appointments
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, msg: 'Server Error' })
  }
}

module.exports = {
  createAppointment,
  statusUpdateByDoctor,
  updateAppointment,
  deleteAppointment,
  getAppointmentsByUser,
  showAppointmentsOfDoctor,
  getAllAppointments
}
