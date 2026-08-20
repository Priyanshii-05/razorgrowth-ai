/**
 * Analytics Service
 * Calculates business metrics from raw data
 * Provides structured analytics to AI service
 */

const demoData = require('../data/demoData')

class AnalyticsService {
  constructor() {
    this.data = demoData
  }

  // Calculate revenue growth/decline
  getRevenueGrowth() {
    const currentPeriod = this.calculatePeriodRevenue(7) // Last 7 days
    const previousPeriod = this.calculatePeriodRevenue(14, 7) // Previous 7 days
    
    if (previousPeriod === 0) return 0
    return ((currentPeriod - previousPeriod) / previousPeriod) * 100
  }

  calculatePeriodRevenue(days, offsetDays = 0) {
    const now = new Date()
    const startDate = new Date(now.getTime() - (days + offsetDays) * 24 * 60 * 60 * 1000)
    const endDate = new Date(now.getTime() - offsetDays * 24 * 60 * 60 * 1000)

    return this.data.orders
      .filter(order => {
        const orderDate = new Date(order.date)
        return orderDate >= startDate && orderDate < endDate && order.status === 'success'
      })
      .reduce((sum, order) => sum + order.amount, 0)
  }

  // Get top performing product
  getTopProduct() {
    const productRevenue = {}
    
    this.data.orders.forEach(order => {
      if (order.status === 'success') {
        productRevenue[order.product] = (productRevenue[order.product] || 0) + order.amount
      }
    })

    return Object.entries(productRevenue).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
  }

  // Get declining product
  getDecliningProduct() {
    const productGrowth = {}
    const products = [...new Set(this.data.orders.map(o => o.product))]

    products.forEach(product => {
      const current = this.getProductRevenue(product, 7)
      const previous = this.getProductRevenue(product, 14, 7)
      
      if (previous > 0) {
        productGrowth[product] = ((current - previous) / previous) * 100
      }
    })

    const declining = Object.entries(productGrowth)
      .filter(([_, growth]) => growth < 0)
      .sort((a, b) => a[1] - b[1])[0]

    return declining ? { name: declining[0], growth: declining[1] } : null
  }

  getProductRevenue(product, days, offsetDays = 0) {
    const now = new Date()
    const startDate = new Date(now.getTime() - (days + offsetDays) * 24 * 60 * 60 * 1000)
    const endDate = new Date(now.getTime() - offsetDays * 24 * 60 * 60 * 1000)

    return this.data.orders
      .filter(order => {
        const orderDate = new Date(order.date)
        return orderDate >= startDate && orderDate < endDate && 
               order.product === product && order.status === 'success'
      })
      .reduce((sum, order) => sum + order.amount, 0)
  }

  // Calculate payment success rate
  getPaymentSuccessRate() {
    const successful = this.data.orders.filter(o => o.status === 'success').length
    const total = this.data.orders.length
    return total > 0 ? (successful / total) * 100 : 0
  }

  // Get inactive customers (no purchase in 45+ days)
  getInactiveCustomers() {
    const fortyFiveDaysAgo = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)
    
    return this.data.customers.filter(customer => {
      const lastPurchase = new Date(customer.lastPurchase)
      return lastPurchase < fortyFiveDaysAgo
    }).length
  }

  // Get peak sales hour
  getPeakSalesHour() {
    const hourlySales = {}
    
    this.data.orders.forEach(order => {
      if (order.status === 'success') {
        const hour = new Date(order.date).getHours()
        hourlySales[hour] = (hourlySales[hour] || 0) + 1
      }
    })

    const peakHour = Object.entries(hourlySales).sort((a, b) => b[1] - a[1])[0]
    return peakHour ? `${peakHour[0]} PM - ${parseInt(peakHour[0]) + 1} PM` : 'N/A'
  }

  // Get payment failure rate by hour
  getHourlyFailureRate() {
    const hourlyStats = {}
    
    this.data.orders.forEach(order => {
      const hour = new Date(order.date).getHours()
      if (!hourlyStats[hour]) {
        hourlyStats[hour] = { total: 0, failed: 0 }
      }
      hourlyStats[hour].total++
      if (order.status === 'failed') {
        hourlyStats[hour].failed++
      }
    })

    return Object.entries(hourlyStats).map(([hour, stats]) => ({
      hour: parseInt(hour),
      failureRate: stats.total > 0 ? (stats.failed / stats.total) * 100 : 0,
      total: stats.total,
      failed: stats.failed
    })).sort((a, b) => b.failureRate - a.failureRate)
  }

  // Get comprehensive analytics for AI
  getAnalyticsForAI() {
    const decliningProduct = this.getDecliningProduct()
    const hourlyFailures = this.getHourlyFailureRate()
    const highFailureHour = hourlyFailures[0]?.failureRate > 20 ? hourlyFailures[0] : null

    return {
      revenueGrowth: this.getRevenueGrowth(),
      topProduct: this.getTopProduct(),
      decliningProduct: decliningProduct?.name || null,
      decliningProductGrowth: decliningProduct?.growth || 0,
      paymentSuccessRate: this.getPaymentSuccessRate(),
      inactiveCustomers: this.getInactiveCustomers(),
      peakHour: this.getPeakSalesHour(),
      highFailureHour: highFailureHour ? `${highFailureHour.hour} PM - ${highFailureHour.hour + 1} PM` : null,
      failureRateIncrease: highFailureHour?.failureRate || 0
    }
  }
}

module.exports = new AnalyticsService()
