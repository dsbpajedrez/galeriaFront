import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { AuthState, User } from '../../types'
import { api } from '../../utils/api'
import { clearStoredToken, getStoredToken, setStoredToken } from '../../utils/storage'

export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterPayload = {
  email: string
  username: string
  password: string
}

export type ForgotPasswordPayload = {
  email: string
}

export type ResetPasswordPayload = {
  token: string
  password: string
}

type LoginResponse = {
  token: string
  user: User
}

const initialToken = getStoredToken()

const initialState: AuthState = {
  user: null,
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  loading: false,
  error: null,
}

export const login = createAsyncThunk('auth/login', async (payload: LoginCredentials) => {
  const res = await api.post<LoginResponse>('/auth/login', payload)
  return res.data
})

export const register = createAsyncThunk(
  'auth/register',
  async (payload: RegisterPayload) => {
    const res = await api.post<{ token?: string; user?: User }>('/auth/register', payload)
    return res.data
  },
)

export const logout = createAsyncThunk('auth/logout', async () => {
  // Si más adelante existe endpoint de logout, se puede activar aquí.
  return true
})

export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (payload: ForgotPasswordPayload) => {
    const res = await api.post<{ message?: string }>('/auth/forgot-password', payload)
    return res.data
  },
)

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (payload: ResetPasswordPayload) => {
    const res = await api.post<{ message?: string }>('/auth/reset-password', payload)
    return res.data
  },
)

export const fetchProfile = createAsyncThunk('auth/fetchProfile', async () => {
  const res = await api.get<User>('/auth/profile')
  return res.data
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setTokenAndUser(state, action: PayloadAction<LoginResponse>) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.isAuthenticated = true
      state.error = null
    },
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload
    },
    hydrateAuthFromStorage(state) {
      const token = getStoredToken()
      state.token = token
      state.isAuthenticated = Boolean(token)
      state.user = state.user // keep existing if any
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        setStoredToken(action.payload.token)
        state.token = action.payload.token
        state.user = action.payload.user
        state.isAuthenticated = true
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Login failed'
      })
      .addCase(register.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false
        // El backend normalmente pide verificación de email; no autenticamos automáticamente.
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Register failed'
      })
      .addCase(logout.fulfilled, (state) => {
        clearStoredToken()
        state.token = null
        state.user = null
        state.isAuthenticated = false
      })
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.loading = false
        // El backend típicamente responde confirmando que se envió email.
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Forgot password failed'
      })
      .addCase(resetPassword.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false
        // Normalmente el backend permite iniciar sesión tras reset.
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Reset password failed'
      })
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
      })
      .addCase(fetchProfile.rejected, (state) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })
  },
})

export const { setTokenAndUser, setUser, hydrateAuthFromStorage } = authSlice.actions
export default authSlice.reducer

