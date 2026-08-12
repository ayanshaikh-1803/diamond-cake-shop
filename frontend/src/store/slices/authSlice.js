import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

const user  = JSON.parse(localStorage.getItem('bakemart_user')  || 'null')
const token = localStorage.getItem('bakemart_token') || null

export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/login', data)
    localStorage.setItem('bakemart_token', res.data.token)
    localStorage.setItem('bakemart_user',  JSON.stringify(res.data.user))
    return res.data
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Login failed') }
})

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/register', data)
    localStorage.setItem('bakemart_token', res.data.token)
    localStorage.setItem('bakemart_user',  JSON.stringify(res.data.user))
    return res.data
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Registration failed') }
})

export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/auth/me')
    return res.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user, token, loading: false, error: null },
  reducers: {
    logout: (state) => {
      state.user  = null
      state.token = null
      localStorage.removeItem('bakemart_token')
      localStorage.removeItem('bakemart_user')
    },
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    const handle = (action) => {
      builder.addCase(action.pending,  (s)    => { s.loading = true; s.error = null })
      builder.addCase(action.fulfilled,(s, a) => { s.loading = false; s.user = a.payload.user; s.token = a.payload.token })
      builder.addCase(action.rejected, (s, a) => { s.loading = false; s.error = a.payload })
    }
    handle(login); handle(register)
    builder.addCase(getMe.fulfilled, (s, a) => { s.user = a.payload.user })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
