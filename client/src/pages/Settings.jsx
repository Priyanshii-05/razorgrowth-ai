import { User, Bell, Shield, Database } from 'lucide-react'

export default function Settings() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings</h1>

      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Profile Settings</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
              <input type="text" defaultValue="Priyanshi's Store" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" defaultValue="priyanshi@example.com" className="input-field" />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Email notifications for insights</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Weekly performance reports</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Alert for payment failures</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600" />
            </label>
          </div>
        </div>

        {/* API Settings */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">API Configuration</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">AI Provider</label>
              <select className="input-field">
                <option>OpenAI (GPT-4)</option>
                <option>Demo Mode (No API Key)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
              <input type="password" placeholder="••••••••••••••••" className="input-field" />
            </div>
          </div>
        </div>

        {/* Data Settings */}
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Data Management</h2>
          </div>
          <div className="space-y-4">
            <button className="btn-secondary">Export Data</button>
            <button className="btn-secondary text-red-600 border-red-300 hover:bg-red-50">
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
