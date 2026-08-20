const express = require('express')
const router = express.Router()
const aiService = require('../services/aiService')

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body
    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }

    const reply = await aiService.chatResponse(message)
    res.json({ reply })
  } catch (error) {
    console.error('Error in agent chat:', error)
    res.status(500).json({ error: 'Failed to process message' })
  }
})

module.exports = router
