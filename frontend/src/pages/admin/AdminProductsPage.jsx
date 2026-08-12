import { useEffect, useState } from 'react'
import api from '../../services/api'
import { formatPrice, formatDate } from '../../utils/helpers'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Spinner from '../../components/ui/Spinner'
import toast from 'react-hot-toast'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'
import { useForm } from 'react-hook-form'

export default function AdminProductsPage() {
  const [products,   setProducts]   = useState([])
  const [categories, setCategories] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [search,     setSearch]     = useState('')
  const [modal,      setModal]      = useState(false)
  const [editing,    setEditing]    = useState(null)
  const [saving,     setSaving]     = useState(false)

  const { register, handleSubmit, reset, setValue } = useForm()

  const load = async () => {
    setLoading(true)
    const [pr, cr] = await Promise.all([api.get('/products?limit=50'), api.get('/categories')])
    setProducts(pr.data.products)
    setCategories(cr.data.categories)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); reset(); setModal(true) }
  const openEdit = (p) => {
    setEditing(p); setModal(true)
    setValue('name',         p.name)
    setValue('price',        p.price)
    setValue('stock',        p.stock)
    setValue('category',     p.category?._id || p.category)
    setValue('description',  p.description)
    setValue('ingredients',  p.ingredients)
    setValue('discount',     p.discount)
    setValue('expiryDays',   p.expiryDays)
  }

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      const fd = new FormData()
      Object.keys(data).forEach(k => { if (k !== 'images' && data[k] !== undefined) fd.append(k, data[k]) })
      if (data.images?.[0]) Array.from(data.images).forEach(f => fd.append('images', f))

      if (editing) await api.put(`/products/${editing._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      else         await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } })

      toast.success(editing ? 'Product updated!' : 'Product created!')
      setModal(false); load()
    } catch (err) { toast.error(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return
    await api.delete(`/products/${id}`)
    toast.success('Product deleted')
    load()
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-800">Products ({products.length})</h1>
        <Button onClick={openAdd} className="gap-2"><FaPlus />Add Product</Button>
      </div>

      {/* Search */}
      <div className="relative mb-5 max-w-xs">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-amber-400" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Image','Name','Category','Price','Stock','Expiry','Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(p => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3"><img src={p.images?.[0] || 'https://via.placeholder.com/40?text=🍰'} alt="" className="w-10 h-10 rounded-lg object-cover" /></td>
                  <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate">{p.name}</td>
                  <td className="px-4 py-3 text-gray-500">{p.category?.name}</td>
                  <td className="px-4 py-3 font-semibold text-amber-700">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.stock <= 5 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.expiryDays}d</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="p-2 hover:bg-amber-50 rounded-lg text-amber-600 transition-colors"><FaEdit /></button>
                      <button onClick={() => deleteProduct(p._id)} className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Product' : 'Add Product'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Product Name *" placeholder="Chocolate Truffle Cake" {...register('name', { required: true })} />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Category *</label>
            <select {...register('category', { required: true })} className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400">
              <option value="">Select category</option>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <Input label="Price (₹) *"    type="number" placeholder="550"  {...register('price',      { required: true })} />
          <Input label="Stock *"        type="number" placeholder="12"   {...register('stock',      { required: true })} />
          <Input label="Discount (%)"   type="number" placeholder="0"    {...register('discount')} />
          <Input label="Expiry (days)"  type="number" placeholder="3"    {...register('expiryDays')} />
          <div className="sm:col-span-2">
            <Input label="Ingredients"  placeholder="Flour, Sugar, Cocoa..."  {...register('ingredients')} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
            <textarea {...register('description')} rows={3} placeholder="Freshly baked..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-amber-400 resize-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-700 block mb-1">Product Images</label>
            <input type="file" multiple accept="image/*" {...register('images')} className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>{editing ? 'Update' : 'Create'} Product</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
