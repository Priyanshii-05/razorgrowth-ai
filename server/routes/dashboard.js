const express = require('express')
const router = express.Router()
const analyticsService = require('../services/analyticsService')
const demoData = require('../data/demoData')

router.get('/', (req, res) => {
  const analytics = analyticsService.getAnalyticsForAI()
  const totalRevenue = demoData.orders
    .filter(o => o.status === 'success')
    .reduce((sum, o) => sum + o.amount, 0)

  const successfulPayments = demoData.orders.filter(o => o.status === 'success').length
  const failedPayments = demoData.orders.filter(o => o.status === 'failed').length
  const totalPayments = demoData.orders.length
  const conversionRate = totalPayments > 0 ? ((successfulPayments / totalPayments) * 100).toFixed(1) : 0
  const avgOrderValue = successfulPayments > 0 ? Math.round(totalRevenue / successfulPayments) : 0

  const returningCustomers = demoData.customers.filter(c => c.segment === 'returning' || c.segment === 'high-value').length

  res.json({
    kpis: [
      { title: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(2)}L`, change: analytics.revenueGrowth.toFixed(1) },
      { title: 'Successful Payments', value: successfulPayments, change: 5.2 },
      { title: 'Conversion Rate', value: `${conversionRate}%`, change: -2.1 },
      { title: 'Avg Order Value', value: `₹${avgOrderValue}`, change: 8.4 },
      { title: 'Returning Customers', value: returningCustomers, change: 12.3 }
    ],
    attentionItems: [
      { title: 'Wireless Earbuds sales declined 31%', severity: 'high' },
      { title: 'Payment failures increased during evening hours', severity: 'medium' },
      { title: '2,340 customers at risk of churn', severity: 'high' }
    ]
  })
})

module.exports = router
