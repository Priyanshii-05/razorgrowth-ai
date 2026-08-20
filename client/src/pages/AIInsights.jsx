import { useState, useEffect } from 'react'
import { getInsights } from '../services/api'
import { Brain, TrendingDown, Lightbulb, CheckCircle } from 'lucide-react'

export default function AIInsights() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    try {
      const response = await getInsights()
      console.log('Insights response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching insights:', error)
      setData({ insights: [] })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading AI insights...</div>
  }

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <Brain className="w-8 h-8 text-primary-600" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Growth Insights</h1>
          <p className="text-gray-500">Automated analysis of your business performance</p>
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-6">
        {data?.insights?.map((insight, index) => (
          <div key={index} className="card">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${
                insight.type === 'negative' 
                  ? 'bg-red-50' 
                  : insight.type === 'positive'
                  ? 'bg-green-50'
                  : 'bg-blue-50'
              }`}>
                {insight.type === 'negative' ? (
                  <TrendingDown className="w-6 h-6 text-red-600" />
                ) : insight.type === 'positive' ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <Lightbulb className="w-6 h-6 text-blue-600" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{insight.title}</h3>
                <p className="text-gray-600 mb-4">{insight.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Possible Reason</p>
                    <p className="text-sm text-gray-900">{insight.reason}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Recommended Action</p>
                    <p className="text-sm text-gray-900">{insight.recommendation}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Expected Impact</p>
                    <p className="text-sm font-medium text-gray-900">{insight.expectedImpact}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Confidence</p>
                    <p className="text-sm font-medium text-primary-600">{insight.confidence}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data?.insights?.length === 0 && (
        <div className="card text-center py-12">
          <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No insights yet</h3>
          <p className="text-gray-500">AI is analyzing your data. Check back soon.</p>
        </div>
      )}
    </div>
  )
}
