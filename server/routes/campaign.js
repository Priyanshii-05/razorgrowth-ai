const express = require('express')
const router = express.Router()
const aiService = require('../services/aiService')

router.post('/generate', async (req, res) => {
  try {
    const campaign = await aiService.generateCampaign(req.body)
    res.json(campaign)
  } catch (error) {
    console.error('Error generating campaign:', error)
    res.status(500).json({ error: 'Failed to generate campaign' })
  }
})

router.post('/launch', (req, res) => {
  try {
    const { campaignId } = req.body
    // Simulate campaign launch
    res.json({ success: true, message: 'Campaign launched successfully', campaignId })
  } catch (error) {
    console.error('Error launching campaign:', error)
    res.status(500).json({ error: 'Failed to launch campaign' })
  }
})

module.exports = router
