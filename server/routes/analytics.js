const express = require('express')
const router = express.Router()
const demoData = require('../data/demoData')

router.get('/', (req, res) => {
  const period = req.query.period || '30d'
  const days = period === '7d' ? 7 : period === '30d' ? 30 : 90

  const now = new Date()
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

  const filteredOrders = demoData.orders.filter(order => {
    const orderDate = new Date(order.date)
    return orderDate >= startDate
  })

  // Revenue over time
  const revenueByDate = {}
  filteredOrders.forEach(order => {
    if (order.status === 'success') {
      const date = new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      revenueByDate[date] = (revenueByDate[date] || 0) + order.amount
    }
  })

  const revenueOverTime = Object.entries(revenueByDate).map(([date, revenue]) => ({
    date,
    revenue: Math.round(revenue)
  }))

  // Payment status
  const successful = filteredOrders.filter(o => o.status === 'success').length
  const failed = filteredOrders.filter(o => o.status === 'failed').length
  const refunded = Math.floor(filteredOrders.length * 0.05)

  // AOV over time
  const aovByDate = {}
  const ordersByDate = {}
  filteredOrders.forEach(order => {
    if (order.status === 'success') {
      const date = new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      aovByDate[date] = (aovByDate[date] || 0) + order.amount
      ordersByDate[date] = (ordersByDate[date] || 0) + 1
    }
  })

  const aovOverTime = Object.entries(aovByDate).map(([date, revenue]) => ({
    date,
    aov: Math.round(revenue / ordersByDate[date])
  }))

  const totalRevenue = filteredOrders.filter(o => o.status === 'success').reduce((sum, o) => sum + o.amount, 0)
  const successRate = filteredOrders.length > 0 ? ((successful / filteredOrders.length) * 100).toFixed(1) : 0

  res.json({
    revenueOverTime,
    paymentStatus: [
      { status: 'Successful', count: successful },
      { status: 'Failed', count: failed },
      { status: 'Refunded', count: refunded }
    ],
    aovOverTime,
    metrics: {
      totalRevenue: `₹${(totalRevenue / 100000).toFixed(2)}L`,
      successfulPayments: successful,
      failedPayments: failed,
      successRate: `${successRate}%`
    }
  })
})

module.exports = router
