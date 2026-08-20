import { useState, useEffect } from 'react'
import { getCustomers } from '../services/api'
import { Users, AlertTriangle, TrendingUp, Clock, UserCheck } from 'lucide-react'

export default function Customers() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      const response = await getCustomers()
      console.log('Customers response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching customers:', error)
      setData({ segments: {}, recentActivity: [] })
    } finally {
      setLoading(false)
    }
  }

  const segments = [
    { key: 'new', name: 'New Customers', icon: Users, color: 'blue' },
    { key: 'returning', name: 'Returning Customers', icon: UserCheck, color: 'green' },
    { key: 'highValue', name: 'High Value Customers', icon: TrendingUp, color: 'purple' },
    { key: 'atRisk', name: 'At Risk Customers', icon: AlertTriangle, color: 'red' },
    { key: 'inactive', name: 'Inactive Customers', icon: Clock, color: 'gray' },
  ]

  if (loading) {
    return <div className="p-8">Loading customer insights...</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Customer Insights</h1>

      {/* Customer Segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {segments.map((segment) => {
          const segmentData = data?.segments?.[segment.key] || {}
          const Icon = segment.icon
          
          return (
            <div key={segment.key} className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 bg-${segment.color}-50 rounded-lg`}>
                  <Icon className={`w-5 h-5 text-${segment.color}-600`} />
                </div>
                <h3 className="font-semibold text-gray-900">{segment.name}</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{segmentData.count || 0}</p>
              <p className="text-sm text-gray-500 mb-3">{segmentData.description || ''}</p>
              <div className="pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Revenue:</span> {segmentData.revenue || '₹0'}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Avg Order:</span> {segmentData.avgOrderValue || '₹0'}
                </p>
              </div>
              {segmentData.recommendedAction && (
                <div className="mt-3 p-2 bg-primary-50 rounded-lg">
                  <p className="text-xs text-primary-700 font-medium">
                    {segmentData.recommendedAction}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Customer Activity */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Customer Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Customer</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Segment</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Last Purchase</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentActivity?.map((customer) => (
                <tr key={customer.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{customer.name}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {customer.segment}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{customer.lastPurchase}</td>
                  <td className="py-3 px-4 text-gray-600">{customer.totalSpent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
