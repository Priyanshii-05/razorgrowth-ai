import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, TrendingUp, Users, Target, ArrowRight } from 'lucide-react'

export default function Landing() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSignIn = (e) => {
    e.preventDefault()
    // Simulated authentication
    navigate('/dashboard')
  }

  const handleDemoMode = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-razorpay-blue via-blue-900 to-primary-900">
      {/* Header */}
      <header className="p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">RazorGrowth AI</h1>
          <button 
            onClick={handleDemoMode}
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Demo Mode
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
            <Brain className="w-4 h-4 text-primary-300" />
            <span className="text-primary-200 text-sm">AI-Powered Growth Intelligence</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Your AI-Powered<br />Merchant Growth Assistant
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Transform your payment data into actionable growth insights. 
            Get AI-powered recommendations to boost revenue, retain customers, and optimize conversions.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={handleDemoMode}
              className="bg-white text-razorpay-blue px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              Try Demo
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => document.getElementById('signin').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 text-white px-8 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <TrendingUp className="w-10 h-10 text-primary-300 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Smart Analytics</h3>
            <p className="text-gray-300">
              Automatically detect sales trends, product performance, and revenue opportunities.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Users className="w-10 h-10 text-primary-300 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Customer Insights</h3>
            <p className="text-gray-300">
              Segment customers, identify at-risk users, and personalize retention strategies.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Target className="w-10 h-10 text-primary-300 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">AI Recommendations</h3>
            <p className="text-gray-300">
              Get actionable growth suggestions with expected impact and confidence scores.
            </p>
          </div>
        </div>

        {/* Sign In Form */}
        <div id="signin" className="max-w-md mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Sign in to your account</h2>
            <form onSubmit={handleSignIn}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button type="submit" className="w-full btn-primary">
                Sign In
              </button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-4">
              Don't have an account? <a href="#" className="text-primary-600 hover:underline">Sign up</a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="p-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400 text-sm">
          © 2026 RazorGrowth AI. Built for Razorpay AI Builder Internship.
        </div>
      </footer>
    </div>
  )
}
