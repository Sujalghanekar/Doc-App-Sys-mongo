const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {                         // 🔴 createdBy ❌ → patientId ✅
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    dateTime: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'approved', 'completed', 'rejected'],
      default: 'pending'
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Appointment', appointmentSchema)
