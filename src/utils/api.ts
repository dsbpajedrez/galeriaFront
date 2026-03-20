import axios from 'axios'
import { getStoredToken, clearStoredToken } from './storage'
import { DEFAULT_API_URL } from '../constants/api'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el token falla, limpiamos para que el UI pueda reautenticar.
    if (error?.response?.status === 401) {
      clearStoredToken()
    }
    return Promise.reject(error)
  },
)

