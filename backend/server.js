const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

// ROUTES
const userRoutes = require('./routes/userRoutes')
const appointmentRoutes = require('./routes/appointmentRoute')
const doctorRoutes = require('./routes/doctorRoute')

const app = express()
const port = process.env.PORT || 7005

// ================= DB CONNECTION =================
connectDB()

// ================= MIDDLEWARE =================
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}))

app.use(express.json())

// ================= STATIC =================
app.use('/uploads', express.static('uploads'))

// ================= ROUTES =================
app.use('/api/user', userRoutes)
app.use('/api/appointment', appointmentRoutes)
app.use('/api/doctor', doctorRoutes)

// ================= ROOT =================
app.get('/', (req, res) => {
  res.send('Server Running 🚀')
})

// ================= START =================
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
