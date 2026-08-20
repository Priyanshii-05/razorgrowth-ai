import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDashboardData } from '../services/api'
import { ArrowUp, ArrowDown, TrendingUp, Users, CreditCard, ShoppingCart, Repeat } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await getDashboardData()
      setData(response.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setData({ kpis: [], attentionItems: [] })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const kpis = data?.kpis || []

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Good morning, Priyanshi 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here's what your business needs attention on today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {kpis.map((kpi, index) => {
          const icons = [
            TrendingUp, Users, CreditCard, ShoppingCart, Repeat
          ]
          const Icon = icons[index % icons.length]
          const isPositive = kpi.change >= 0

          return (
            <div key={kpi.title} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                  {Math.abs(kpi.change)}%
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">{kpi.title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
              <p className="text-xs text-gray-400 mt-1">vs previous month</p>
            </div>
          )
        })}
      </div>

      {/* Attention Items */}
      <div className="card mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Needs Attention</h2>
        <div className="space-y-3">
          {data?.attentionItems?.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-900 font-medium">{item.title}</span>
              </div>
              <button 
                onClick={() => navigate('/products')}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                View Details →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => navigate('/agent')}
          className="card cursor-pointer hover:shadow-md transition-shadow"
        >
          <h3 className="font-semibold text-gray-900 mb-2">Ask Growth Agent</h3>
          <p className="text-sm text-gray-500 mb-4">Get instant answers about your business performance</p>
          <button className="btn-primary text-sm">Start Chat</button>
        </div>
        <div 
          onClick={() => navigate('/campaigns')}
          className="card cursor-pointer hover:shadow-md transition-shadow"
        >
          <h3 className="font-semibold text-gray-900 mb-2">Generate Campaign</h3>
          <p className="text-sm text-gray-500 mb-4">Create AI-powered marketing campaigns</p>
          <button className="btn-primary text-sm">Create Campaign</button>
        </div>
        <div 
          onClick={() => navigate('/recommendations')}
          className="card cursor-pointer hover:shadow-md transition-shadow"
        >
          <h3 className="font-semibold text-gray-900 mb-2">View Recommendations</h3>
          <p className="text-sm text-gray-500 mb-4">See AI-suggested growth actions</p>
          <button className="btn-primary text-sm">View All</button>
        </div>
      </div>
    </div>
  )
}
