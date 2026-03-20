import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { ObrasState, ObraDetails, ObraSummary } from '../../types'
import { api } from '../../utils/api'

const initialState: ObrasState = {
  list: [],
  selected: null,
  loading: false,
  error: null,
}

export const fetchObras = createAsyncThunk('obras/fetchAll', async () => {
  const res = await api.get<ObraSummary[]>('/obras')
  return res.data
})

export const fetchObraById = createAsyncThunk('obras/fetchById', async (id: string) => {
  const res = await api.get<ObraDetails>(`/obras/${id}`)
  return res.data
})

const obrasSlice = createSlice({
  name: 'obras',
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchObras.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchObras.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchObras.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Failed to load obras'
      })
      .addCase(fetchObraById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchObraById.fulfilled, (state, action) => {
        state.loading = false
        state.selected = action.payload
      })
      .addCase(fetchObraById.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Failed to load obra'
      })
  },
})

export const { clearSelected } = obrasSlice.actions
export default obrasSlice.reducer

