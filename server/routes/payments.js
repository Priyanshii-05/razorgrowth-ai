const express = require('express')
const router = express.Router()
const demoData = require('../data/demoData')
const analyticsService = require('../services/analyticsService')

router.get('/', (req, res) => {
  const period = req.query.period || '30d'
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90

  const now = new Date()
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

  const filteredOrders = demoData.orders.filter(order => {
    const orderDate = new Date(order.date)
    return orderDate >= startDate
  })

  const successful = filteredOrders.filter(o => o.status === 'success').length
  const failed = filteredOrders.filter(o => o.status === 'failed').length
  const refunds = Math.floor(filteredOrders.length * 0.05)
  const total = filteredOrders.length
  const successRate = total > 0 ? ((successful / total) * 100).toFixed(1) : 0

  // Payment methods
  const methodCounts = {}
  filteredOrders.forEach(order => {
    methodCounts[order.paymentMethod] = (methodCounts[order.paymentMethod] || 0) + 1
  })

  const paymentMethods = Object.entries(methodCounts).map(([name, count]) => ({
    name,
    count,
    percentage: ((count / total) * 100).toFixed(1)
  }))

  // Hourly trends
  const hourlyStats = {}
  filteredOrders.forEach(order => {
    const hour = new Date(order.date).getHours()
    if (!hourlyStats[hour]) {
      hourlyStats[hour] = { total: 0, failed: 0 }
    }
    hourlyStats[hour].total++
    if (order.status === 'failed') {
      hourlyStats[hour].failed++
    }
  })

  const maxCount = Math.max(...Object.values(hourlyStats).map(s => s.total))
  const hourlyTrends = Object.entries(hourlyStats).map(([hour, stats]) => ({
    hour: parseInt(hour),
    count: stats.total,
    height: maxCount > 0 ? (stats.total / maxCount) * 100 : 0
  }))

  // Alerts
  const hourlyFailures = analyticsService.getHourlyFailureRate()
  const alerts = []

  if (hourlyFailures[0]?.failureRate > 20) {
    alerts.push({
      title: 'Payment failure rate increased by 4.8%',
      description: 'Payment failures are significantly higher during evening hours.',
      recommendation: 'Investigate payment failures between 8 PM–10 PM.'
    })
  }

  res.json({
    metrics: {
      successful,
      failed,
      successRate: `${successRate}%`,
      refunds
    },
    alerts,
    paymentMethods,
    hourlyTrends
  })
})

module.exports = router
