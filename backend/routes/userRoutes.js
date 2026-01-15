const express = require('express')
const userController = require('../controllers/userController')
const { auth, admin } = require('../middlewares/authMiddleware')
const upload = require('../middlewares/multer')
const User = require('../models/userModel')

const { applyDoctor } = require('../controllers/doctorController')

const router = express.Router()

// ================= AUTH =================
router.post('/register', userController.register)
router.post('/login', userController.login)

// ================= USER =================
router.get('/me', auth, userController.getUserInfo)

// ================= DOCTORS =================
router.get('/doctors', userController.doctorList)

// ================= ADMIN =================
router.get('/all', auth, admin, userController.getAllUsers)

// ================= APPLY FOR DOCTOR =================
router.post('/apply-doctor', auth, applyDoctor)

// ================= UPLOAD PROFILE IMAGE =================
router.post(
  '/upload-profile',
  auth,
  upload.single('image'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ msg: 'No file uploaded' })
      }

      // ✅ MongoDB update
      await User.findByIdAndUpdate(req.user.id, {
        image: req.file.filename
      })

      res.status(200).json({
        success: true,
        image: req.file.filename
      })
    } catch (error) {
      console.log(error)
      res.status(500).json({ msg: 'Upload failed' })
    }
  }
)

module.exports = router
