require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/razorgrowth'

if (process.env.MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err))
} else {
  console.log('Running without MongoDB - using demo data')
}

// Routes
app.use('/api/dashboard', require('./routes/dashboard'))
app.use('/api/analytics', require('./routes/analytics'))
app.use('/api/products', require('./routes/products'))
app.use('/api/customers', require('./routes/customers'))
app.use('/api/payments', require('./routes/payments'))
app.use('/api/insights', require('./routes/insights'))
app.use('/api/agent', require('./routes/agent'))
app.use('/api/campaign', require('./routes/campaign'))
app.use('/api/recommendations', require('./routes/recommendations'))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RazorGrowth AI API is running' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
