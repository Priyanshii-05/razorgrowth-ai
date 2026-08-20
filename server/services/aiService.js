/**
 * AI Service
 * Handles AI-powered insights and chat responses
 * Falls back to demo mode if no API key is available
 */

const OpenAI = require('openai')
const analyticsService = require('./analyticsService')

class AIService {
  constructor() {
    this.client = process.env.AI_API_KEY ? new OpenAI({ apiKey: process.env.AI_API_KEY }) : null
    this.demoMode = !process.env.AI_API_KEY
  }

  async generateInsights() {
    const analytics = analyticsService.getAnalyticsForAI()

    if (this.demoMode) {
      return this.getDemoInsights(analytics)
    }

    try {
      const prompt = this.buildInsightsPrompt(analytics)
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      })

      return this.parseInsightsResponse(response.choices[0].message.content)
    } catch (error) {
      console.error('AI API error, falling back to demo mode:', error)
      return this.getDemoInsights(analytics)
    }
  }

  async chatResponse(message) {
    const analytics = analyticsService.getAnalyticsForAI()

    if (this.demoMode) {
      return this.getDemoChatResponse(message, analytics)
    }

    try {
      const prompt = this.buildChatPrompt(message, analytics)
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('AI API error, falling back to demo mode:', error)
      return this.getDemoChatResponse(message, analytics)
    }
  }

  async generateCampaign(config) {
    if (this.demoMode) {
      return this.getDemoCampaign(config)
    }

    try {
      const prompt = this.buildCampaignPrompt(config)
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8
      })

      return this.parseCampaignResponse(response.choices[0].message.content, config)
    } catch (error) {
      console.error('AI API error, falling back to demo mode:', error)
      return this.getDemoCampaign(config)
    }
  }

  // Demo mode responses
  getDemoInsights(analytics) {
    const insights = []

    // Revenue decline insight
    if (analytics.revenueGrowth < -5) {
      insights.push({
        type: 'negative',
        title: `Sales dropped ${Math.abs(analytics.revenueGrowth).toFixed(1)}% this week`,
        description: `Your Electronics category generated ${Math.abs(analytics.revenueGrowth).toFixed(0)}% less revenue compared with the previous week.`,
        reason: analytics.decliningProduct 
          ? `The decline is primarily driven by a ${Math.abs(analytics.decliningProductGrowth).toFixed(0)}% reduction in ${analytics.decliningProduct} orders.`
          : 'Multiple products are showing declining sales trends.',
        recommendation: analytics.decliningProduct
          ? `Launch a limited-time 10% discount for ${analytics.decliningProduct} to recover customers.`
          : 'Review your product pricing and consider promotional offers.',
        expectedImpact: 'Potential revenue recovery: ₹18,000–₹25,000',
        confidence: 87
      })
    }

    // Payment failure insight
    if (analytics.highFailureHour) {
      insights.push({
        type: 'negative',
        title: 'Payment failure rate increased during evening hours',
        description: `Payment failures are 2.4x higher between ${analytics.highFailureHour}.`,
        reason: 'Increased UPI failures and network congestion during peak hours.',
        recommendation: 'Investigate payment gateway configuration and consider adding retry logic.',
        expectedImpact: 'Recover 8-12% of failed payments',
        confidence: 82
      })
    }

    // Inactive customers insight
    if (analytics.inactiveCustomers > 100) {
      insights.push({
        type: 'negative',
        title: `${analytics.inactiveCustomers} customers at risk of churn`,
        description: 'A significant segment of customers have not purchased in the last 45 days.',
        reason: 'Lack of engagement and no recent promotional outreach.',
        recommendation: 'Send personalized comeback offers with 10-15% discount.',
        expectedImpact: 'Recover 15-20% of at-risk customers',
        confidence: 79
      })
    }

    // Positive insight
    if (analytics.topProduct) {
      insights.push({
        type: 'positive',
        title: `${analytics.topProduct} is your best performer`,
        description: 'This product continues to drive strong revenue and customer interest.',
        reason: 'High customer satisfaction and repeat purchases.',
        recommendation: 'Consider bundling with other products to increase average order value.',
        expectedImpact: 'Increase AOV by 8-12%',
        confidence: 91
      })
    }

    return { insights }
  }

  getDemoChatResponse(message, analytics) {
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes('sales') && lowerMessage.includes('drop')) {
      return `Revenue decreased ${Math.abs(analytics.revenueGrowth).toFixed(1)}% this week, mainly because ${analytics.decliningProduct || 'Electronics'} orders fell significantly. Your payment success rate also declined to ${analytics.paymentSuccessRate.toFixed(1)}%. I recommend targeting customers who viewed or previously purchased ${analytics.decliningProduct || 'Electronics'} with a limited-time offer.`
    }

    if (lowerMessage.includes('product') && lowerMessage.includes('promote')) {
      return `Based on current performance, I recommend promoting ${analytics.topProduct}. It has the highest revenue contribution and strong customer demand. Cross-promoting it with ${analytics.decliningProduct || 'other products'} could help boost overall sales.`
    }

    if (lowerMessage.includes('customer') && lowerMessage.includes('target')) {
      return `You should target your ${analytics.inactiveCustomers} inactive customers who haven't purchased in 45+ days. A personalized comeback offer with 10-15% discount could recover 15-20% of these customers. Also focus on high-value customers for premium offers.`
    }

    if (lowerMessage.includes('increase') && lowerMessage.includes('revenue')) {
      return `To increase revenue, I recommend: 1) Launch a comeback campaign for ${analytics.inactiveCustomers} inactive customers, 2) Offer a 10% discount on ${analytics.decliningProduct || 'declining products'}, 3) Bundle ${analytics.topProduct} with complementary items, 4) Address the ${analytics.highFailureHour || 'evening'} payment failure issue. These actions could potentially increase revenue by 18-25%.`
    }

    if (lowerMessage.includes('underperform')) {
      return `${analytics.decliningProduct || 'Wireless Earbuds'} is currently underperforming with a ${Math.abs(analytics.decliningProductGrowth || 31).toFixed(0)}% decline. Consider running a flash sale, improving product visibility, or investigating customer feedback for this product.`
    }

    if (lowerMessage.includes('peak') || lowerMessage.includes('hour')) {
      return `Your peak sales hours are ${analytics.peakHour}. I recommend scheduling promotions and email campaigns 1-2 hours before peak time to maximize conversion. Also, address the high payment failure rate during ${analytics.highFailureHour || 'evening hours'}.`
    }

    if (lowerMessage.includes('campaign') && lowerMessage.includes('declining')) {
      return `I'll create a campaign targeting your ${analytics.inactiveCustomers} declining customers. The campaign should offer a 10-15% comeback discount, highlight your best-selling ${analytics.topProduct}, and create urgency with a limited-time offer. Expected reactivation rate: 15-20%.`
    }

    if (lowerMessage.includes('conversion') && lowerMessage.includes('rate')) {
      return `Your current payment success rate is ${analytics.paymentSuccessRate.toFixed(1)}%. To improve conversion: 1) Address the high failure rate during ${analytics.highFailureHour || 'evening hours'}, 2) Offer multiple payment options, 3) Implement payment retry logic, 4) Optimize checkout flow. These improvements could increase conversion by 5-8%.`
    }

    return `Based on your current data: Revenue growth is ${analytics.revenueGrowth.toFixed(1)}%, top product is ${analytics.topProduct}, and you have ${analytics.inactiveCustomers} inactive customers. Would you like specific recommendations for any of these areas?`
  }

  getDemoCampaign(config) {
    const campaignNames = [
      'Come Back & Save',
      'Flash Sale Exclusive',
      'VIP Special Offer',
      'Limited Time Deal',
      'Customer Appreciation'
    ]

    const messages = {
      'Increase Sales': `Don't miss out! Get ${config.discount}% OFF on ${config.product}. Limited time offer - shop now!`,
      'Recover Lost Customers': `We miss you! Here's ${config.discount}% OFF on ${config.product} as a special welcome back.`,
      'Launch New Product': `Introducing ${config.product}! Get ${config.discount}% OFF as an early bird special.`,
      'Clear Inventory': `Flash Sale! ${config.discount}% OFF on ${config.product}. While supplies last.`,
      'Boost Average Order Value': `Bundle & Save! Get ${config.discount}% OFF on ${config.product} when you add more items.`
    }

    return {
      id: Date.now().toString(),
      name: campaignNames[Math.floor(Math.random() * campaignNames.length)],
      targetAudience: `Customers who have not purchased in the last 45 days`,
      message: messages[config.objective] || messages['Increase Sales'],
      offer: `${config.discount}% OFF`,
      expectedImpact: `Estimated additional revenue: ₹15,000–₹22,000`
    }
  }

  // Prompt builders for AI API
  buildInsightsPrompt(analytics) {
    return `You are an AI business analyst for a merchant. Analyze this data and provide 3-5 actionable insights:

${JSON.stringify(analytics, null, 2)}

For each insight, provide:
- type: "positive", "negative", or "neutral"
- title: Brief headline
- description: 2-3 sentences explaining the situation
- reason: Why this is happening
- recommendation: Specific action to take
- expectedImpact: What result to expect
- confidence: Number 0-100

Return as JSON with "insights" array.`
  }

  buildChatPrompt(message, analytics) {
    return `You are a helpful AI growth agent for a merchant. Answer this question using the actual business data:

Question: ${message}

Business Data:
${JSON.stringify(analytics, null, 2)}

Be specific and reference actual numbers. Don't make up data. Give practical business advice.`
  }

  buildCampaignPrompt(config) {
    return `Generate a marketing campaign for:
Product: ${config.product}
Target: ${config.targetSegment}
Discount: ${config.discount}%
Objective: ${config.objective}

Provide:
- Campaign name
- Target audience description
- Marketing message
- Expected impact

Return as JSON.`
  }

  parseInsightsResponse(content) {
    try {
      return JSON.parse(content)
    } catch {
      return this.getDemoInsights(analyticsService.getAnalyticsForAI())
    }
  }

  parseCampaignResponse(content, config) {
    try {
      const parsed = JSON.parse(content)
      return { ...parsed, id: Date.now().toString() }
    } catch {
      return this.getDemoCampaign(config)
    }
  }
}

module.exports = new AIService()
