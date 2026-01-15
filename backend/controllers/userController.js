const User = require('../models/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

// ================= REGISTER =================
const register = async (req, res) => {
  try {
    const { name, email, password, contactNumber, address } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'All fields required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ msg: 'Password must be at least 6 characters' })
    }

    const emailRegex = /^\S+@\S+\.\S+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ msg: 'Invalid email format' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ msg: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await User.create({
      name,
      email,
      password: hashedPassword,
      contactNumber,
      address
    })

    res.status(201).json({
      success: true,
      msg: 'Register successfully'
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: 'Server Error' })
  }
}

// ================= LOGIN =================
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ msg: 'User not found' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ msg: 'Password incorrect' })
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.SECRET_KEY,
      { expiresIn: '1d' }
    )

    res.status(200).json({
      success: true,
      msg: 'Login successful',
      token
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: 'Server Error' })
  }
}

// ================= GET USER INFO =================
const getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      'name email address role image'
    )

    if (!user) {
      return res.status(404).json({ msg: 'User not found' })
    }

    res.status(200).json({
      success: true,
      user
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: 'Server Error' })
  }
}

// ================= DOCTOR LIST =================
const doctorList = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'Doctor' })
      .select('name email')

    res.status(200).json({
      success: true,
      doctors
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: 'Server Error' })
  }
}

// ================= GET ALL USERS (ADMIN) =================
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('name email role address')

    res.status(200).json({
      success: true,
      users
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: 'Server Error' })
  }
}

module.exports = {
  register,
  login,
  getUserInfo,
  doctorList,
  getAllUsers
}
