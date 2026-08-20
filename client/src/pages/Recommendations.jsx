import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRecommendations } from '../services/api'
import { Lightbulb, ArrowRight, TrendingUp, Users, AlertTriangle } from 'lucide-react'

export default function Recommendations() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const response = await getRecommendations()
      console.log('Recommendations response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      setData({ recommendations: [] })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading recommendations...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <Lightbulb className="w-8 h-8 text-primary-600" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Recommendation Center</h1>
          <p className="text-gray-500">Actionable growth suggestions for your business</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.recommendations?.map((rec, index) => {
          const icons = {
            product: TrendingUp,
            customer: Users,
            payment: AlertTriangle
          }
          const Icon = icons[rec.type] || Lightbulb

          return (
            <div key={index} className="card">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{rec.category}</p>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{rec.reason}</p>

              <div className="p-3 bg-green-50 rounded-lg mb-4">
                <p className="text-xs text-green-600 font-medium">
                  Potential impact: {rec.impact}
                </p>
              </div>

              <button 
                onClick={() => {
                  if (rec.action.includes('Campaign')) navigate('/campaigns')
                  else if (rec.action.includes('Offer')) navigate('/campaigns')
                  else if (rec.action.includes('Insights')) navigate('/payments')
                  else navigate('/products')
                }}
                className="w-full btn-primary text-sm flex items-center justify-center gap-2"
              >
                {rec.action}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )
        })}
      </div>

      {data?.recommendations?.length === 0 && (
        <div className="card text-center py-12">
          <Lightbulb className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No recommendations yet</h3>
          <p className="text-gray-500">AI is analyzing your data. Check back soon.</p>
        </div>
      )}
    </div>
  )
}
