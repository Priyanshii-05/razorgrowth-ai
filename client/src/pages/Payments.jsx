import { useState, useEffect } from 'react'
import { getPayments } from '../services/api'
import { AlertTriangle, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react'

export default function Payments() {
  const [data, setData] = useState(null)
  const [period, setPeriod] = useState('30d')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPayments()
  }, [period])

  const fetchPayments = async () => {
    setLoading(true)
    try {
      const response = await getPayments(period)
      console.log('Payments response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching payments:', error)
      setData({ metrics: {}, alerts: [], paymentMethods: [], hourlyTrends: [] })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading payment insights...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Payment Health</h1>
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

      {/* Payment Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="text-gray-500 text-sm font-medium">Successful</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data?.metrics?.successful || 0}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="w-5 h-5 text-red-600" />
            <h3 className="text-gray-500 text-sm font-medium">Failed</h3>
          </div>
          <p className="text-2xl font-bold text-red-600">{data?.metrics?.failed || 0}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <h3 className="text-gray-500 text-sm font-medium">Success Rate</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data?.metrics?.successRate || '0%'}</p>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-gray-600" />
            <h3 className="text-gray-500 text-sm font-medium">Refunds</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{data?.metrics?.refunds || 0}</p>
        </div>
      </div>

      {/* Alerts */}
      {data?.alerts?.length > 0 && (
        <div className="mb-8 space-y-4">
          {data.alerts.map((alert, index) => (
            <div key={index} className="card border-l-4 border-l-red-500">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                  {alert.recommendation && (
                    <div className="mt-2 p-2 bg-primary-50 rounded-lg">
                      <p className="text-xs text-primary-700 font-medium">
                        💡 {alert.recommendation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payment Methods */}
      <div className="card mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h2>
        <div className="space-y-3">
          {data?.paymentMethods?.map((method) => (
            <div key={method.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-900">{method.name}</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">{method.count} transactions</span>
                <span className="text-sm font-medium text-gray-900">{method.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Trends */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Hourly Payment Trends</h2>
        <div className="grid grid-cols-12 gap-1">
          {data?.hourlyTrends?.map((hour) => (
            <div key={hour.hour} className="text-center">
              <div 
                className="w-full bg-primary-600 rounded-t-sm" 
                style={{ height: `${hour.height}%`, minHeight: '4px' }}
                title={`${hour.hour}:00 - ${hour.count} payments`}
              ></div>
              <span className="text-xs text-gray-500">{hour.hour}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
