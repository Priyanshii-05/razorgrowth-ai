const express = require('express')
const router = express.Router()
const demoData = require('../data/demoData')

router.get('/', (req, res) => {
  const segments = {
    new: { count: 0, revenue: 0, avgOrderValue: 0, description: 'First-time purchasers' },
    returning: { count: 0, revenue: 0, avgOrderValue: 0, description: 'Repeat customers' },
    highValue: { count: 0, revenue: 0, avgOrderValue: 0, description: 'Top spenders (>₹10K)' },
    atRisk: { count: 0, revenue: 0, avgOrderValue: 0, description: 'No purchase in 30-45 days' },
    inactive: { count: 0, revenue: 0, avgOrderValue: 0, description: 'No purchase in 45+ days' }
  }

  demoData.customers.forEach(customer => {
    const segment = segments[customer.segment] || segments.new
    segment.count++
    segment.revenue += customer.totalSpent
  })

  Object.keys(segments).forEach(key => {
    const segment = segments[key]
    segment.avgOrderValue = segment.count > 0 ? `₹${Math.round(segment.revenue / segment.count)}` : '₹0'
    segment.revenue = `₹${segment.revenue.toLocaleString()}`
  })

  segments.inactive.recommendedAction = 'Send personalized 10% comeback offer'
  segments.atRisk.recommendedAction = 'Engage with special promotions'
  segments.highValue.recommendedAction = 'Offer exclusive VIP benefits'

  const recentActivity = demoData.customers
    .sort((a, b) => new Date(b.lastPurchase) - new Date(a.lastPurchase))
    .slice(0, 10)
    .map(customer => ({
      id: customer.id,
      name: customer.name,
      segment: customer.segment.charAt(0).toUpperCase() + customer.segment.slice(1),
      lastPurchase: new Date(customer.lastPurchase).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      totalSpent: `₹${customer.totalSpent.toLocaleString()}`
    }))

  res.json({
    segments,
    recentActivity
  })
})

module.exports = router
