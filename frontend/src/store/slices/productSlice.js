import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchProducts = createAsyncThunk('product/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/products', { params })
    return res.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchProductById = createAsyncThunk('product/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/products/${id}`)
    return res.data.product
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchFeatured    = createAsyncThunk('product/featured',    async (_, { rejectWithValue }) => { try { const r = await api.get('/products/featured');    return r.data.products } catch(e) { return rejectWithValue(e.response?.data?.message) } })
export const fetchBestSellers = createAsyncThunk('product/bestsellers', async (_, { rejectWithValue }) => { try { const r = await api.get('/products/bestsellers'); return r.data.products } catch(e) { return rejectWithValue(e.response?.data?.message) } })
export const fetchNewArrivals = createAsyncThunk('product/newarrivals', async (_, { rejectWithValue }) => { try { const r = await api.get('/products/newarrivals'); return r.data.products } catch(e) { return rejectWithValue(e.response?.data?.message) } })

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [], total: 0, pages: 1, page: 1,
    product: null, featured: [], bestSellers: [], newArrivals: [],
    loading: false, error: null,
  },
  reducers: { clearProduct: (s) => { s.product = null } },
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending,     s => { s.loading = true })
    b.addCase(fetchProducts.fulfilled,   (s,a) => { s.loading=false; s.products=a.payload.products; s.total=a.payload.total; s.pages=a.payload.pages; s.page=a.payload.page })
    b.addCase(fetchProducts.rejected,    (s,a) => { s.loading=false; s.error=a.payload })
    b.addCase(fetchProductById.pending,  s => { s.loading=true; s.product=null })
    b.addCase(fetchProductById.fulfilled,(s,a) => { s.loading=false; s.product=a.payload })
    b.addCase(fetchProductById.rejected, (s,a) => { s.loading=false; s.error=a.payload })
    b.addCase(fetchFeatured.fulfilled,    (s,a) => { s.featured=a.payload })
    b.addCase(fetchBestSellers.fulfilled, (s,a) => { s.bestSellers=a.payload })
    b.addCase(fetchNewArrivals.fulfilled, (s,a) => { s.newArrivals=a.payload })
  },
})
export const { clearProduct } = productSlice.actions
export default productSlice.reducer
