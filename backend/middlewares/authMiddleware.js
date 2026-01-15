const jwt = require('jsonwebtoken')
require('dotenv').config()

// ================= AUTH =================
const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ msg: 'Unauthorized' })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.SECRET_KEY)

    // decoded => { id, role, iat, exp }
    req.user = {
      id: decoded.id,
      role: decoded.role
    }

    next()
  } catch (error) {
    return res.status(401).json({ msg: 'Invalid or expired token' })
  }
}

// ================= DOCTOR =================
const doctor = (req, res, next) => {
  if (req.user.role === 'Doctor') {
    return next()
  }
  return res.status(403).json({ msg: 'Doctor access only' })
}

// ================= ADMIN =================
const admin = (req, res, next) => {
  if (req.user.role === 'Admin') {
    return next()
  }
  return res.status(403).json({ msg: 'Admin access only' })
}

module.exports = { auth, doctor, admin }
