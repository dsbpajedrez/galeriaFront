import { Link, useNavigate } from 'react-router-dom'
import { Paper, Typography } from '@mui/material'
import toast from 'react-hot-toast'
import { LoginForm } from '@/components/forms/LoginForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { login } from '@/store/slices/authSlice'

export function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { error, loading } = useAppSelector((s) => s.auth)

  return (
    <div className="max-w-md mx-auto px-4 py-10 w-full">
      <Paper className="p-6" elevation={1}>
        <Typography variant="h5" fontWeight={700}>
          Iniciar sesión
        </Typography>

        <div className="mt-4">
          <LoginForm
            error={error}
            onSubmit={async (values) => {
              try {
                const result = await dispatch(login(values)).unwrap()
                toast.success('Bienvenido/a')
                if (result.user?.role === 'admin') navigate('/admin')
                else navigate('/galeria')
              } catch {
                // El slice ya actualiza error.
                toast.error('No se pudo iniciar sesión')
              }
            }}
          />

          {loading ? (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
              Procesando...
            </p>
          ) : null}

          <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
            <Link to="/register" className="text-sm text-purple-700 hover:underline">
              Crear cuenta
            </Link>
            <Link to="/forgot-password" className="text-sm text-purple-700 hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Al entrar, se guardará tu sesión usando token JWT.
          </p>
        </div>
      </Paper>

    </div>
  )
}

