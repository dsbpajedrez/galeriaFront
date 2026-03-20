import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppDispatch } from '@/store/hooks'
import { fetchProfile, hydrateAuthFromStorage } from '@/store/slices/authSlice'
import { MainLayout } from '@/components/layout/MainLayout'
import { ProtectedRoute } from '@/components/middleware/ProtectedRoute'
import { getStoredToken } from '@/utils/storage'

import { HomePage } from '@/pages/HomePage'

const suspenseFallback = (
  <div className="max-w-6xl mx-auto px-4 py-10">Cargando...</div>
)

const GalleryPage = lazy(async () => ({
  default: (await import('@/pages/GalleryPage')).GalleryPage,
}))
const ObraDetailPage = lazy(async () => ({
  default: (await import('@/pages/ObraDetailPage')).ObraDetailPage,
}))
const ProcessPage = lazy(async () => ({
  default: (await import('@/pages/ProcessPage')).ProcessPage,
}))
const ConceptPage = lazy(async () => ({
  default: (await import('@/pages/ConceptPage')).ConceptPage,
}))
const ReferencesPage = lazy(async () => ({
  default: (await import('@/pages/ReferencesPage')).ReferencesPage,
}))
const AboutPage = lazy(async () => ({
  default: (await import('@/pages/AboutPage')).AboutPage,
}))

const LoginPage = lazy(async () => ({
  default: (await import('@/pages/LoginPage')).LoginPage,
}))
const RegisterPage = lazy(async () => ({
  default: (await import('@/pages/RegisterPage')).RegisterPage,
}))
const ForgotPasswordPage = lazy(async () => ({
  default: (await import('@/pages/ForgotPasswordPage')).ForgotPasswordPage,
}))
const ResetPasswordPage = lazy(async () => ({
  default: (await import('@/pages/ResetPasswordPage')).ResetPasswordPage,
}))

const AdminDashboard = lazy(async () => ({
  default: (await import('@/pages/AdminDashboard')).AdminDashboard,
}))
const NotFoundPage = lazy(async () => ({
  default: (await import('@/pages/NotFoundPage')).NotFoundPage,
}))

export default function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(hydrateAuthFromStorage())
    const token = getStoredToken()
    if (token) {
      dispatch(fetchProfile()).catch(() => {})
    }
  }, [dispatch])

  return (
    <MainLayout>
      <Suspense fallback={suspenseFallback}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/galeria" element={<GalleryPage />} />
          <Route path="/obras/:id" element={<ObraDetailPage />} />
          <Route path="/proceso" element={<ProcessPage />} />
          <Route path="/conceptualizacion" element={<ConceptPage />} />
          <Route path="/referencias" element={<ReferencesPage />} />
          <Route path="/acerca-de" element={<AboutPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/not-found" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
      </Suspense>
    </MainLayout>
  )
}
