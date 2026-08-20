const express = require('express')
const router = express.Router()
const aiService = require('../services/aiService')

router.get('/', async (req, res) => {
  try {
    const insights = await aiService.generateInsights()
    res.json(insights)
  } catch (error) {
    console.error('Error generating insights:', error)
    res.status(500).json({ error: 'Failed to generate insights' })
  }
})

module.exports = router
