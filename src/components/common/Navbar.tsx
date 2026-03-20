import { useMemo, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logout } from '@/store/slices/authSlice'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/proceso', label: 'Proceso' },
  { to: '/conceptualizacion', label: 'Concepto' },
  { to: '/referencias', label: 'Referencias' },
  { to: '/acerca-de', label: 'Acerca de' },
]

export function Navbar() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const auth = useAppSelector((s) => s.auth)
  const role = auth.user?.role
  const [mobileOpen, setMobileOpen] = useState(false)

  const isAdmin = role === 'admin'

  const items = useMemo(() => {
    return [
      ...navItems,
      ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
    ]
  }, [isAdmin])

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <NavLink
          to="/"
          className="text-lg font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
          onClick={() => setMobileOpen(false)}
        >
          Blog Arte
        </NavLink>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded p-2 border border-gray-200 dark:border-gray-800"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span aria-hidden="true">{mobileOpen ? '✕' : '☰'}</span>
        </button>

        <nav className="hidden md:flex items-center gap-4" aria-label="Navegación principal">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'text-sm font-medium rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 px-2 py-1',
                  isActive
                    ? 'bg-purple-100 text-purple-900 dark:bg-purple-900/30 dark:text-purple-200'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-900/60',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {auth.isAuthenticated ? (
            <button
              type="button"
              className="hidden sm:inline-flex items-center rounded px-3 py-2 text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              onClick={async () => {
                try {
                  await dispatch(logout()).unwrap()
                  toast.success('Sesión cerrada')
                  navigate('/')
                } catch {
                  toast.error('No se pudo cerrar sesión')
                }
              }}
            >
              Cerrar sesión
            </button>
          ) : (
            <NavLink
              to="/login"
              className="hidden sm:inline-flex items-center rounded px-3 py-2 text-sm font-medium bg-purple-600 text-white hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              onClick={() => setMobileOpen(false)}
            >
              Entrar
            </NavLink>
          )}
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 px-4 py-2">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'text-sm font-medium rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 px-2 py-2',
                    isActive
                      ? 'bg-purple-100 text-purple-900 dark:bg-purple-900/30 dark:text-purple-200'
                      : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-900/60',
                  ].join(' ')
                }
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}

