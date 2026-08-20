import { useState } from 'react'
import { generateCampaign, launchCampaign } from '../services/api'
import { Megaphone, Target, Tag, TrendingUp, Sparkles } from 'lucide-react'

export default function Campaigns() {
  const [formData, setFormData] = useState({
    product: '',
    targetSegment: '',
    discount: 10,
    objective: ''
  })
  const [generatedCampaign, setGeneratedCampaign] = useState(null)
  const [loading, setLoading] = useState(false)
  const [launching, setLaunching] = useState(false)

  const products = [
    'Premium Coffee',
    'Wireless Earbuds',
    'Fitness Band',
    'Skincare Kit',
    'Travel Backpack',
    'Smart Watch',
    'Yoga Mat',
    'Bluetooth Speaker'
  ]

  const segments = [
    'New Customers',
    'Returning Customers',
    'High Value Customers',
    'At Risk Customers',
    'Inactive Customers'
  ]

  const objectives = [
    'Increase Sales',
    'Recover Lost Customers',
    'Launch New Product',
    'Clear Inventory',
    'Boost Average Order Value'
  ]

  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await generateCampaign(formData)
      setGeneratedCampaign(response.data)
    } catch (error) {
      console.error('Error generating campaign:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLaunch = async () => {
    setLaunching(true)
    try {
      await launchCampaign(generatedCampaign.id)
      alert('Campaign launched successfully!')
      setGeneratedCampaign(null)
      setFormData({ product: '', targetSegment: '', discount: 10, objective: '' })
    } catch (error) {
      console.error('Error launching campaign:', error)
      alert('Failed to launch campaign')
    } finally {
      setLaunching(false)
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <Megaphone className="w-8 h-8 text-primary-600" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaign Generator</h1>
          <p className="text-gray-500">Create AI-powered marketing campaigns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Campaign Form */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Configure Campaign</h2>
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Tag className="w-4 h-4 inline mr-1" />
                Product
              </label>
              <select
                value={formData.product}
                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select a product</option>
                {products.map((product) => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Target className="w-4 h-4 inline mr-1" />
                Target Customer Segment
              </label>
              <select
                value={formData.targetSegment}
                onChange={(e) => setFormData({ ...formData, targetSegment: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select a segment</option>
                {segments.map((segment) => (
                  <option key={segment} value={segment}>{segment}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount Percentage
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>5%</span>
                <span className="font-medium text-primary-600">{formData.discount}%</span>
                <span>50%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                Campaign Objective
              </label>
              <select
                value={formData.objective}
                onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select an objective</option>
                {objectives.map((objective) => (
                  <option key={objective} value={objective}>{objective}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                'Generating...'
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Campaign
                </>
              )}
            </button>
          </form>
        </div>

        {/* Generated Campaign */}
        <div>
          {generatedCampaign ? (
            <div className="card">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-6 h-6 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Generated Campaign</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wide">Campaign Name</label>
                  <p className="text-xl font-bold text-gray-900 mt-1">{generatedCampaign.name}</p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wide">Target Audience</label>
                  <p className="text-gray-900 mt-1">{generatedCampaign.targetAudience}</p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wide">Message</label>
                  <p className="text-gray-900 mt-1 p-3 bg-gray-50 rounded-lg">{generatedCampaign.message}</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 uppercase tracking-wide">Offer</label>
                    <p className="text-2xl font-bold text-primary-600 mt-1">{generatedCampaign.offer}</p>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 uppercase tracking-wide">Expected Impact</label>
                    <p className="text-gray-900 mt-1">{generatedCampaign.expectedImpact}</p>
                  </div>
                </div>

                <button
                  onClick={handleLaunch}
                  disabled={launching}
                  className="w-full btn-primary disabled:opacity-50"
                >
                  {launching ? 'Launching...' : 'Launch Campaign'}
                </button>
              </div>
            </div>
          ) : (
            <div className="card h-full flex items-center justify-center">
              <div className="text-center">
                <Megaphone className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Campaign Generated</h3>
                <p className="text-gray-500">Configure your campaign settings and click generate to create an AI-powered campaign.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
