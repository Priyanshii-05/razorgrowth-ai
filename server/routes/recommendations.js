const express = require('express')
const router = express.Router()
const analyticsService = require('../services/analyticsService')

router.get('/', (req, res) => {
  const analytics = analyticsService.getAnalyticsForAI()
  const recommendations = []

  // Product recommendation
  if (analytics.decliningProduct) {
    recommendations.push({
      type: 'product',
      category: 'Product Performance',
      title: `Promote ${analytics.decliningProduct}`,
      reason: `Orders declined ${Math.abs(analytics.decliningProductGrowth).toFixed(0)}% over the last 14 days.`,
      impact: `+₹24K monthly revenue`,
      action: 'Create Campaign'
    })
  }

  // Customer recommendation
  if (analytics.inactiveCustomers > 100) {
    recommendations.push({
      type: 'customer',
      category: 'Customer Retention',
      title: 'Target inactive customers',
      reason: `${analytics.inactiveCustomers} customers have not purchased in 45+ days.`,
      impact: '+8–12% reactivation',
      action: 'Generate Offer'
    })
  }

  // Payment recommendation
  if (analytics.highFailureHour) {
    recommendations.push({
      type: 'payment',
      category: 'Payment Health',
      title: 'Investigate evening payment failures',
      reason: `Payment failures are 2.4x higher between ${analytics.highFailureHour}.`,
      impact: 'Recover 5-8% lost revenue',
      action: 'Review Payment Insights'
    })
  }

  // General recommendations
  recommendations.push({
    type: 'product',
    category: 'Growth Opportunity',
    title: `Promote ${analytics.topProduct}`,
    reason: 'Your best-selling product has high customer satisfaction.',
    impact: '+15-20% cross-sell revenue',
    action: 'Create Bundle Offer'
  })

  res.json({ recommendations })
})

module.exports = router
