import type { ReactNode } from 'react'
import { useMemo } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'

export function ProtectedRoute({
  children,
  requiredRole,
}: {
  children: ReactNode
  requiredRole?: 'admin'
}) {
  const location = useLocation()
  const auth = useAppSelector((s) => s.auth)

  const isAllowed = useMemo(() => {
    if (!auth.isAuthenticated) return false
    if (requiredRole === 'admin') return auth.user?.role === 'admin'
    return true
  }, [auth.isAuthenticated, auth.user?.role, requiredRole])

  if (!isAllowed) {
    // Si no está autenticado, lo mandamos a login. Si está autenticado pero no es admin, usamos NotFound.
    const to = auth.isAuthenticated ? '/not-found' : '/login'
    return <Navigate to={to} state={{ from: location.pathname }} replace />
  }

  return children
}

