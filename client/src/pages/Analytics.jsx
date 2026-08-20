import { useState, useEffect } from 'react'
import { getAnalytics } from '../services/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function Analytics() {
  const [data, setData] = useState(null)
  const [period, setPeriod] = useState('30d')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [period])

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const response = await getAnalytics(period)
      console.log('Analytics response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching analytics:', error)
      setData({ revenueOverTime: [], paymentStatus: [], aovOverTime: [], metrics: {} })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading analytics...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Sales Analytics</h1>
        <div className="flex gap-2">
          {['7d', '30d', '90d'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                period === p
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {p === '7d' ? '7 Days' : p === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="card mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data?.revenueOverTime || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Payment Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.paymentStatus || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Average Order Value</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data?.aovOverTime || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="aov" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data?.metrics?.totalRevenue || '₹0'}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm font-medium">Successful Payments</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data?.metrics?.successfulPayments || 0}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm font-medium">Failed Payments</h3>
          <p className="text-2xl font-bold text-red-600 mt-1">{data?.metrics?.failedPayments || 0}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm font-medium">Success Rate</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data?.metrics?.successRate || '0%'}</p>
        </div>
      </div>
    </div>
  )
}
