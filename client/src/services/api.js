import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Dashboard
export const getDashboardData = () => api.get('/dashboard')

// Analytics
export const getAnalytics = (period = '30d') => api.get(`/analytics?period=${period}`)

// Products
export const getProducts = () => api.get('/products')

// Customers
export const getCustomers = () => api.get('/customers')

// Payments
export const getPayments = (period = '30d') => api.get(`/payments?period=${period}`)

// AI Insights
export const getInsights = () => api.get('/insights')

// AI Agent
export const chatWithAgent = (message) => api.post('/agent/chat', { message })

// Campaigns
export const generateCampaign = (data) => api.post('/campaign/generate', data)
export const launchCampaign = (campaignId) => api.post('/campaign/launch', { campaignId })

// Recommendations
export const getRecommendations = () => api.get('/recommendations')

export default api
