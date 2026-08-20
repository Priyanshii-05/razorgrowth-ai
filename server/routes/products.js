const express = require('express')
const router = express.Router()
const demoData = require('../data/demoData')
const analyticsService = require('../services/analyticsService')

router.get('/', (req, res) => {
  const productRevenue = {}
  const productUnits = {}
  const productGrowth = {}

  demoData.orders.forEach(order => {
    if (order.status === 'success') {
      productRevenue[order.product] = (productRevenue[order.product] || 0) + order.amount
      productUnits[order.product] = (productUnits[order.product] || 0) + 1
    }
  })

  // Calculate growth for each product
  Object.keys(productRevenue).forEach(product => {
    const current = analyticsService.getProductRevenue(product, 7)
    const previous = analyticsService.getProductRevenue(product, 14, 7)
    if (previous > 0) {
      productGrowth[product] = ((current - previous) / previous) * 100
    }
  })

  const topProducts = Object.entries(productRevenue)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, revenue]) => ({
      name,
      revenue: `₹${revenue.toLocaleString()}`,
      unitsSold: productUnits[name],
      growth: productGrowth[name]?.toFixed(1) || 0
    }))

  const decliningProducts = Object.entries(productGrowth)
    .filter(([_, growth]) => growth < 0)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5)
    .map(([name, growth]) => ({
      name,
      revenue: `₹${productRevenue[name].toLocaleString()}`,
      unitsSold: productUnits[name],
      growth: growth.toFixed(1)
    }))

  const totalRevenue = Object.values(productRevenue).reduce((sum, val) => sum + val, 0)
  const revenueByProduct = Object.entries(productRevenue)
    .map(([name, revenue]) => ({
      name,
      revenue: `₹${revenue.toLocaleString()}`,
      percentage: ((revenue / totalRevenue) * 100).toFixed(1)
    }))
    .sort((a, b) => parseFloat(b.percentage) - parseFloat(a.percentage))

  res.json({
    topProducts,
    decliningProducts,
    revenueByProduct
  })
})

module.exports = router
