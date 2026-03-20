import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { ComentariosState, Comment } from '../../types'
import { api } from '../../utils/api'

const initialState: ComentariosState = {
  byObraId: {},
  loading: false,
}

export const fetchComentariosByObraId = createAsyncThunk(
  'comentarios/fetchByObraId',
  async (obraId: string) => {
    const res = await api.get<Comment[]>(`/obras/${obraId}/comentarios`)
    return { obraId, comments: res.data }
  },
)

export const addComentario = createAsyncThunk(
  'comentarios/add',
  async (payload: { obraId: string; text: string }) => {
    const res = await api.post<Comment>(`/obras/${payload.obraId}/comentarios`, {
      text: payload.text,
    })
    return { obraId: payload.obraId, comment: res.data }
  },
)

const comentariosSlice = createSlice({
  name: 'comentarios',
  initialState,
  reducers: {
    clearComentarios(state) {
      state.byObraId = {}
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComentariosByObraId.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchComentariosByObraId.fulfilled, (state, action) => {
        state.loading = false
        state.byObraId[action.payload.obraId] = action.payload.comments
      })
      .addCase(fetchComentariosByObraId.rejected, (state) => {
        state.loading = false
      })
      .addCase(addComentario.fulfilled, (state, action) => {
        const { obraId, comment } = action.payload
        state.byObraId[obraId] = [...(state.byObraId[obraId] ?? []), comment]
      })
  },
})

export const { clearComentarios } = comentariosSlice.actions
export default comentariosSlice.reducer

