const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema(
  {
    specialization: {
      type: String,
      required: true,
      trim: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    experience: {
      type: Number,
      required: true,
      min: 0
    },

    fees: {
      type: Number,
      required: true,
      min: 0
    },

    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Doctor', doctorSchema)
