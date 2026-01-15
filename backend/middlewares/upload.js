const upload = require('../middlewares/multer')
const { auth } = require('../middlewares/authMiddleware')

router.post(
  '/upload-profile',
  auth,
  upload.single('image'),
  async (req, res) => {
    await User.findByIdAndUpdate(req.user.id, {
      image: req.file.filename
    })

    res.status(200).json({
      success: true,
      msg: 'Image uploaded successfully',
      image: req.file.filename
    })
  }
)
