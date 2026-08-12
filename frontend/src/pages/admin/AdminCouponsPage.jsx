import { useEffect, useState } from 'react'
import api from '../../services/api'
import { formatDate, formatPrice } from '../../utils/helpers'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Spinner from '../../components/ui/Spinner'
import toast from 'react-hot-toast'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'
import { useForm } from 'react-hook-form'

export default function AdminCouponsPage() {
  const [coupons,  setCoupons]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [modal,    setModal]    = useState(false)
  const [editing,  setEditing]  = useState(null)
  const [saving,   setSaving]   = useState(false)
  const { register, handleSubmit, reset, setValue } = useForm()

  const load = async () => { setLoading(true); const r = await api.get('/coupons'); setCoupons(r.data.coupons); setLoading(false) }
  useEffect(() => { load() }, [])

  const openAdd  = () => { setEditing(null); reset(); setModal(true) }
  const openEdit = (c) => {
    setEditing(c); setModal(true)
    Object.keys(c).forEach(k => setValue(k, c[k]))
    setValue('expiryDate', new Date(c.expiryDate).toISOString().split('T')[0])
  }

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      if (editing) await api.put(`/coupons/${editing._id}`, data)
      else         await api.post('/coupons', data)
      toast.success(editing ? 'Coupon updated!' : 'Coupon created!')
      setModal(false); load()
    } catch (err) { toast.error(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  const del = async (id) => { if (!confirm('Delete?')) return; await api.delete(`/coupons/${id}`); toast.success('Deleted'); load() }

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-800">Coupons</h1>
        <Button onClick={openAdd} className="gap-2"><FaPlus />Add Coupon</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map(c => (
          <div key={c._id} className="bg-white rounded-2xl shadow-sm p-5 border-l-4 border-amber-500">
            <div className="flex justify-between items-start mb-3">
              <span className="font-mono font-bold text-amber-700 text-lg bg-amber-50 px-3 py-1 rounded-lg">{c.code}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {c.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">{c.description || '—'}</p>
            <div className="text-xs text-gray-500 space-y-1 mb-4">
              <p>Discount: <strong className="text-gray-700">{c.discountType === 'percentage' ? `${c.discountValue}%` : formatPrice(c.discountValue)}</strong></p>
              <p>Min Order: <strong className="text-gray-700">{formatPrice(c.minOrderAmount)}</strong></p>
              <p>Used: <strong className="text-gray-700">{c.usedCount}/{c.usageLimit}</strong></p>
              <p>Expires: <strong className="text-gray-700">{formatDate(c.expiryDate)}</strong></p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(c)} className="p-2 hover:bg-amber-50 rounded-lg text-amber-600"><FaEdit /></button>
              <button onClick={() => del(c._id)} className="p-2 hover:bg-red-50 rounded-lg text-red-500"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Coupon' : 'Add Coupon'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Code *" placeholder="SAVE20" {...register('code', { required: true })} className="uppercase" />
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Type</label>
              <select {...register('discountType')} className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400">
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <Input label="Discount Value *" type="number" {...register('discountValue', { required: true })} />
            <Input label="Min Order (₹)"   type="number" {...register('minOrderAmount')} />
            <Input label="Max Discount (₹)"type="number" {...register('maxDiscount')} />
            <Input label="Usage Limit"     type="number" {...register('usageLimit')} />
            <div className="col-span-2">
              <Input label="Expiry Date *" type="date" {...register('expiryDate', { required: true })} />
            </div>
            <div className="col-span-2">
              <Input label="Description" placeholder="20% off on orders above ₹500" {...register('description')} />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
