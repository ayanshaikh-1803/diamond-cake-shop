import { useEffect, useState } from 'react'
import api from '../../services/api'
import { formatDate } from '../../utils/helpers'
import Spinner from '../../components/ui/Spinner'
import Button from '../../components/ui/Button'
import toast from 'react-hot-toast'
import { FaToggleOn, FaToggleOff, FaTrash } from 'react-icons/fa'

const ROLES = ['customer','employee','manager','admin']
const ROLE_COLOR = { customer:'bg-blue-100 text-blue-700', employee:'bg-green-100 text-green-700', manager:'bg-purple-100 text-purple-700', admin:'bg-red-100 text-red-700' }

export default function AdminUsersPage() {
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => { setLoading(true); const r = await api.get('/users'); setUsers(r.data.users); setLoading(false) }
  useEffect(() => { load() }, [])

  const updateRole = async (id, role) => {
    try { await api.put(`/users/${id}/role`, { role }); toast.success('Role updated'); load() }
    catch { toast.error('Failed to update role') }
  }

  const toggleStatus = async (id) => {
    try { await api.put(`/users/${id}/toggle`); toast.success('Status updated'); load() }
    catch { toast.error('Failed') }
  }

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return
    await api.delete(`/users/${id}`); toast.success('User deleted'); load()
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>

  return (
    <div>
      <h1 className="text-2xl font-display font-bold text-gray-800 mb-6">Users ({users.length})</h1>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Name','Email','Phone','Role','Status','Joined','Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name?.[0]?.toUpperCase()}</div>
                      <span className="font-medium text-gray-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3 text-gray-500">{u.phone || '—'}</td>
                  <td className="px-4 py-3">
                    <select value={u.role} onChange={e => updateRole(u._id, e.target.value)}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 outline-none cursor-pointer ${ROLE_COLOR[u.role]}`}>
                      {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button onClick={() => toggleStatus(u._id)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors text-lg">
                        {u.isActive ? <FaToggleOn className="text-green-500" /> : <FaToggleOff />}
                      </button>
                      <button onClick={() => deleteUser(u._id)} className="p-2 hover:bg-red-50 rounded-lg text-red-400 transition-colors"><FaTrash /></button>
                    </div>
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
