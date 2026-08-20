import { useState, useEffect } from 'react'
import { getProducts } from '../services/api'
import { ArrowUp, ArrowDown, TrendingUp, TrendingDown } from 'lucide-react'

export default function Products() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await getProducts()
      console.log('Products response:', response.data)
      setData(response.data)
    } catch (error) {
      console.error('Error fetching products:', error)
      setData({ topProducts: [], decliningProducts: [], revenueByProduct: [] })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading product insights...</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Product Insights</h1>

      {/* Top Products */}
      <div className="card mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Product</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Revenue</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Units Sold</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Growth</th>
              </tr>
            </thead>
            <tbody>
              {data?.topProducts?.map((product) => (
                <tr key={product.name} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{product.name}</td>
                  <td className="py-3 px-4 text-gray-600">{product.revenue}</td>
                  <td className="py-3 px-4 text-gray-600">{product.unitsSold}</td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 text-green-600 font-medium">
                      <ArrowUp className="w-4 h-4" />
                      {product.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Declining Products */}
      <div className="card mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Declining Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Product</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Revenue</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Units Sold</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Growth</th>
              </tr>
            </thead>
            <tbody>
              {data?.decliningProducts?.map((product) => (
                <tr key={product.name} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{product.name}</td>
                  <td className="py-3 px-4 text-gray-600">{product.revenue}</td>
                  <td className="py-3 px-4 text-gray-600">{product.unitsSold}</td>
                  <td className="py-3 px-4">
                    <span className="flex items-center gap-1 text-red-600 font-medium">
                      <ArrowDown className="w-4 h-4" />
                      {Math.abs(product.growth)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenue by Product */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Distribution</h2>
        <div className="space-y-4">
          {data?.revenueByProduct?.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <span className="text-sm text-gray-500">{item.revenue}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full" 
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
