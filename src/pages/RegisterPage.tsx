import { Paper, Typography } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { RegisterForm } from '@/components/forms/RegisterForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { register } from '@/store/slices/authSlice'

export function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { error, loading } = useAppSelector((s) => s.auth)

  return (
    <div className="max-w-md mx-auto px-4 py-10 w-full">
      <Paper className="p-6" elevation={1}>
        <Typography variant="h5" fontWeight={700}>
          Crear cuenta
        </Typography>

        <div className="mt-4">
          <RegisterForm
            error={error}
            onSubmit={async (values) => {
              try {
                await dispatch(register(values)).unwrap()
                toast.success('Cuenta creada. Revisa tu email para verificar.')
                navigate('/login')
              } catch {
                toast.error('No se pudo crear la cuenta')
              }
            }}
          />

          {loading ? (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
              Procesando...
            </p>
          ) : null}

          <div className="mt-4">
            <Link to="/login" className="text-sm text-purple-700 hover:underline">
              Volver a iniciar sesión
            </Link>
          </div>
        </div>
      </Paper>
    </div>
  )
}

