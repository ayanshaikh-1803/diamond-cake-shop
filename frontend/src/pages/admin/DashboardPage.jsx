import { useEffect, useState } from 'react'
import api from '../../services/api'
import { formatPrice, formatDate, STATUS_COLOR } from '../../utils/helpers'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import Spinner from '../../components/ui/Spinner'
import { FaShoppingBag, FaUsers, FaBox, FaRupeeSign, FaExclamationTriangle } from 'react-icons/fa'

export default function DashboardPage() {
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/analytics/dashboard')
      .then(r => setData(r.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Spinner size="lg" /></div>

  const { stats, monthlySales, topProducts, recentOrders, lowStock, statusData } = data

  const statCards = [
    { label: 'Total Orders',    value: stats.totalOrders,                  icon: FaShoppingBag, color: 'bg-blue-500' },
    { label: 'Total Customers', value: stats.totalUsers,                   icon: FaUsers,       color: 'bg-green-500' },
    { label: 'Products',        value: stats.totalProducts,                icon: FaBox,         color: 'bg-purple-500' },
    { label: 'Revenue',         value: formatPrice(stats.totalRevenue),    icon: FaRupeeSign,   color: 'bg-amber-500' },
  ]

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-display font-bold text-gray-800">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4">
            <div className={`${s.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white`}>
              <s.icon className="text-lg" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlySales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="_id.month" tickFormatter={m => ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m]} tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => formatPrice(v)} />
              <Bar dataKey="revenue" fill="#d97706" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Order Status Distribution</h2>
          <div className="space-y-3">
            {statusData?.map(s => (
              <div key={s._id} className="flex items-center gap-3">
                <span className="text-xs w-32 truncate text-gray-600">{s._id}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-3">
                  <div className="bg-amber-500 h-3 rounded-full" style={{ width: `${(s.count / stats.totalOrders) * 100}%` }} />
                </div>
                <span className="text-xs font-medium text-gray-600 w-8 text-right">{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders?.map(o => (
              <div key={o._id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{o.user?.name}</p>
                  <p className="text-xs text-gray-400">{formatDate(o.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-amber-700">{formatPrice(o.totalPrice)}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[o.orderStatus]}`}>{o.orderStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaExclamationTriangle className="text-orange-500" />Low Stock Alerts
          </h2>
          {lowStock?.length === 0 ? <p className="text-gray-400 text-sm">All products are well stocked ✓</p> : (
            <div className="space-y-3">
              {lowStock?.map(p => (
                <div key={p._id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <p className="text-sm font-medium text-gray-800">{p.name}</p>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                    {p.stock === 0 ? 'Out of Stock' : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
