/**
 * Demo Data Generator
 * Creates realistic merchant data for demonstration
 */

const products = [
  { id: 1, name: 'Premium Coffee', price: 799, category: 'Food & Beverages' },
  { id: 2, name: 'Wireless Earbuds', price: 1499, category: 'Electronics' },
  { id: 3, name: 'Fitness Band', price: 999, category: 'Electronics' },
  { id: 4, name: 'Skincare Kit', price: 1299, category: 'Beauty' },
  { id: 5, name: 'Travel Backpack', price: 2499, category: 'Fashion' },
  { id: 6, name: 'Smart Watch', price: 4999, category: 'Electronics' },
  { id: 7, name: 'Yoga Mat', price: 599, category: 'Sports' },
  { id: 8, name: 'Bluetooth Speaker', price: 1999, category: 'Electronics' }
]

const paymentMethods = ['UPI', 'Card', 'Net Banking', 'Wallet']

const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Priya', 'Ananya', 'Diya', 'Riya', 'Sanya', 'Myra', 'Aadhya', 'Pari', 'Anika', 'Roshni']
const lastNames = ['Sharma', 'Patel', 'Singh', 'Kumar', 'Verma', 'Gupta', 'Malhotra', 'Rao', 'Nair', 'Iyer']

// Generate customers
function generateCustomers(count) {
  const customers = []
  const now = new Date()

  for (let i = 0; i < count; i++) {
    const daysSinceLastPurchase = Math.floor(Math.random() * 90)
    const lastPurchase = new Date(now.getTime() - daysSinceLastPurchase * 24 * 60 * 60 * 1000)
    const totalOrders = Math.floor(Math.random() * 10) + 1
    const totalSpent = totalOrders * (Math.floor(Math.random() * 3000) + 500)

    customers.push({
      id: `CUST${String(i + 1).padStart(4, '0')}`,
      name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      email: `customer${i + 1}@example.com`,
      segment: daysSinceLastPurchase > 45 ? 'inactive' : daysSinceLastPurchase > 30 ? 'at-risk' : totalSpent > 10000 ? 'high-value' : totalOrders > 3 ? 'returning' : 'new',
      lastPurchase: lastPurchase.toISOString(),
      totalOrders,
      totalSpent
    })
  }

  return customers
}

// Generate orders with deliberate demo scenario
function generateOrders(count) {
  const orders = []
  const now = new Date()
  const customerIds = Array.from({ length: 500 }, (_, i) => `CUST${String(i + 1).padStart(4, '0')}`)

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90)
    const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
    const hour = Math.floor(Math.random() * 24)
    date.setHours(hour, Math.floor(Math.random() * 60), 0, 0)

    // Demo scenario: Wireless Earbuds declining recently
    let productIndex
    if (daysAgo < 14) {
      // Recent orders: less Wireless Earbuds (index 1)
      productIndex = Math.random() < 0.15 ? 1 : Math.floor(Math.random() * products.length)
    } else {
      // Older orders: more Wireless Earbuds
      productIndex = Math.random() < 0.35 ? 1 : Math.floor(Math.random() * products.length)
    }

    const product = products[productIndex]

    // Demo scenario: higher failure rate during evening (8-10 PM)
    let status
    if (hour >= 20 && hour <= 22 && Math.random() < 0.25) {
      status = 'failed'
    } else {
      status = Math.random() < 0.92 ? 'success' : 'failed'
    }

    orders.push({
      id: `ORD${String(i + 1).padStart(6, '0')}`,
      customerId: customerIds[Math.floor(Math.random() * customerIds.length)],
      product: product.name,
      amount: product.price,
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      status,
      date: date.toISOString()
    })
  }

  return orders.sort((a, b) => new Date(b.date) - new Date(a.date))
}

const customers = generateCustomers(500)
const orders = generateOrders(1200)

module.exports = {
  products,
  customers,
  orders
}
