import { useEffect, useState } from 'react'
import api from '../../services/api'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Spinner from '../../components/ui/Spinner'
import toast from 'react-hot-toast'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'
import { useForm } from 'react-hook-form'

export default function AdminCategoriesPage() {
  const [cats,    setCats]    = useState([])
  const [loading, setLoading] = useState(true)
  const [modal,   setModal]   = useState(false)
  const [editing, setEditing] = useState(null)
  const [saving,  setSaving]  = useState(false)
  const { register, handleSubmit, reset, setValue } = useForm()

  const load = async () => { setLoading(true); const r = await api.get('/categories/all'); setCats(r.data.categories); setLoading(false) }
  useEffect(() => { load() }, [])

  const openAdd  = () => { setEditing(null); reset(); setModal(true) }
  const openEdit = (c) => { setEditing(c); setValue('name', c.name); setValue('icon', c.icon); setValue('description', c.description); setModal(true) }

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      const fd = new FormData()
      Object.keys(data).forEach(k => { if (k !== 'image' && data[k]) fd.append(k, data[k]) })
      if (data.image?.[0]) fd.append('image', data.image[0])
      if (editing) await api.put(`/categories/${editing._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      else         await api.post('/categories', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success(editing ? 'Category updated!' : 'Category created!')
      setModal(false); load()
    } catch (err) { toast.error(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  const del = async (id) => {
    if (!confirm('Delete this category?')) return
    await api.delete(`/categories/${id}`); toast.success('Deleted'); load()
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold text-gray-800">Categories</h1>
        <Button onClick={openAdd} className="gap-2"><FaPlus />Add Category</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {cats.map(c => (
          <div key={c._id} className="bg-white rounded-2xl shadow-sm p-4 text-center hover:shadow-md transition-shadow">
            <div className="text-4xl mb-2">{c.icon}</div>
            <p className="font-semibold text-gray-800 text-sm mb-1">{c.name}</p>
            <p className="text-xs text-gray-400 mb-3 truncate">{c.description || '—'}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'} block mb-3`}>
              {c.isActive ? 'Active' : 'Inactive'}
            </span>
            <div className="flex justify-center gap-2">
              <button onClick={() => openEdit(c)} className="p-2 hover:bg-amber-50 rounded-lg text-amber-600"><FaEdit /></button>
              <button onClick={() => del(c._id)}  className="p-2 hover:bg-red-50  rounded-lg text-red-500"><FaTrash /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Category' : 'Add Category'} size="sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name *"       placeholder="Cakes"         {...register('name',        { required: true })} />
          <Input label="Icon (Emoji)" placeholder="🎂"            {...register('icon')} />
          <Input label="Description"  placeholder="Delicious..."  {...register('description')} />
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Category Image</label>
            <input type="file" accept="image/*" {...register('image')} className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100" />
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
