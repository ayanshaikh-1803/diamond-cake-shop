import { useEffect, useState } from 'react'
import api from '../../services/api'
import { formatPrice, formatDate, STATUS_COLOR, ORDER_STATUSES } from '../../utils/helpers'
import Spinner from '../../components/ui/Spinner'
import Button from '../../components/ui/Button'
import toast from 'react-hot-toast'

export default function AdminOrdersPage() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [filter,  setFilter]  = useState('')
  const [updating, setUpdating] = useState(null)

  const load = async () => {
    setLoading(true)
    const res = await api.get(`/orders${filter ? `?status=${filter}` : ''}`)
    setOrders(res.data.orders)
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  const updateStatus = async (orderId, status) => {
    setUpdating(orderId)
    try {
      await api.put(`/orders/${orderId}/status`, { status })
      toast.success('Order status updated!')
      load()
    } catch (err) { toast.error('Update failed') }
    finally { setUpdating(null) }
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-gray-800 mb-6">Orders ({orders.length})</h1>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setFilter('')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${!filter ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300'}`}>
          All
        </button>
        {ORDER_STATUSES.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === s ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Order ID','Customer','Date','Items','Total','Status','Update Status'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(o => (
                <tr key={o._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">#{o._id.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{o.user?.name}</p>
                    <p className="text-xs text-gray-400">{o.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(o.createdAt)}</td>
                  <td className="px-4 py-3 text-gray-600">{o.items?.length} items</td>
                  <td className="px-4 py-3 font-bold text-amber-700">{formatPrice(o.totalPrice)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLOR[o.orderStatus]}`}>{o.orderStatus}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select value={o.orderStatus} onChange={e => updateStatus(o._id, e.target.value)}
                      disabled={updating === o._id || o.orderStatus === 'Delivered' || o.orderStatus === 'Cancelled'}
                      className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs outline-none focus:border-amber-400 disabled:opacity-50 cursor-pointer">
                      {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
