import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authApi from '../../api/authApi'

export const loginThunk = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const res = await authApi.login(email, password)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur de connexion')
  }
})

export const registerThunk = createAsyncThunk('auth/register', async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const res = await authApi.register(name, email, password)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message ?? 'Erreur d\'inscription')
  }
})

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await authApi.logout()
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending,    (state) => { state.loading = true;  state.error = null })
      .addCase(loginThunk.fulfilled,  (state) => { state.loading = false; state.isAuthenticated = true })
      .addCase(loginThunk.rejected,   (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(registerThunk.pending,   (state) => { state.loading = true;  state.error = null })
      .addCase(registerThunk.fulfilled, (state) => { state.loading = false })
      .addCase(registerThunk.rejected,  (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(logoutThunk.fulfilled, (state) => { state.isAuthenticated = false })
  },
})

export const { clearError } = authSlice.actions
export default authSlice.reducer

// Selectors
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthLoading     = (state) => state.auth.loading
export const selectAuthError       = (state) => state.auth.error
