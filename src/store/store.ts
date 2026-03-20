import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import obrasReducer from './slices/obrasSlice'
import comentariosReducer from './slices/comentariosSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    obras: obrasReducer,
    comentarios: comentariosReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

