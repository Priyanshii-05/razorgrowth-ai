import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Products from './pages/Products'
import Customers from './pages/Customers'
import Payments from './pages/Payments'
import AIInsights from './pages/AIInsights'
import GrowthAgent from './pages/GrowthAgent'
import Campaigns from './pages/Campaigns'
import Recommendations from './pages/Recommendations'
import Settings from './pages/Settings'
import MainLayout from './components/MainLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="products" element={<Products />} />
          <Route path="customers" element={<Customers />} />
          <Route path="payments" element={<Payments />} />
          <Route path="insights" element={<AIInsights />} />
          <Route path="agent" element={<GrowthAgent />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="recommendations" element={<Recommendations />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
