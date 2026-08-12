import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const createOrder = createAsyncThunk('order/create', async (data, { rejectWithValue }) => {
  try { const res = await api.post('/orders', data); return res.data.order }
  catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchMyOrders = createAsyncThunk('order/myOrders', async (_, { rejectWithValue }) => {
  try { const res = await api.get('/orders/my'); return res.data.orders }
  catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchOrderById = createAsyncThunk('order/fetchOne', async (id, { rejectWithValue }) => {
  try { const res = await api.get(`/orders/${id}`); return res.data.order }
  catch (err) { return rejectWithValue(err.response?.data?.message) }
})

const orderSlice = createSlice({
  name: 'order',
  initialState: { orders: [], order: null, loading: false, error: null, success: false },
  reducers: { resetOrderState: s => { s.success=false; s.error=null; s.order=null } },
  extraReducers: (b) => {
    b.addCase(createOrder.pending,    s => { s.loading=true })
    b.addCase(createOrder.fulfilled,  (s,a) => { s.loading=false; s.success=true; s.order=a.payload })
    b.addCase(createOrder.rejected,   (s,a) => { s.loading=false; s.error=a.payload })
    b.addCase(fetchMyOrders.fulfilled,(s,a) => { s.orders=a.payload })
    b.addCase(fetchOrderById.fulfilled,(s,a) => { s.order=a.payload })
  },
})
export const { resetOrderState } = orderSlice.actions
export default orderSlice.reducer
