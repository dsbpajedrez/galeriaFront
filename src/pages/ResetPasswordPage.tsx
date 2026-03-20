import { useMemo } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { Paper, Typography } from '@mui/material'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { resetPassword } from '@/store/slices/authSlice'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

const schema = z.object({
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

type Values = z.infer<typeof schema>

export function ResetPasswordPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''

  const { error, loading } = useAppSelector((s) => s.auth)

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: '' },
  })

  const tokenOk = useMemo(() => token.trim().length > 0, [token])

  return (
    <div className="max-w-md mx-auto px-4 py-10 w-full">
      <Paper className="p-6" elevation={1}>
        <Typography variant="h5" fontWeight={700}>
          Restablecer contraseña
        </Typography>

        {!tokenOk ? (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">
            Falta el token de restablecimiento en la URL.
          </p>
        ) : (
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={form.handleSubmit(async (values) => {
              try {
                await dispatch(resetPassword({ token, password: values.password })).unwrap()
                toast.success('Contraseña actualizada')
                navigate('/login')
              } catch {
                toast.error('No se pudo restablecer la contraseña')
              }
            })}
          >
            <Controller
              name="password"
              control={form.control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Nueva contraseña"
                  type="password"
                  error={Boolean(form.formState.errors.password)}
                  helperText={form.formState.errors.password?.message}
                />
              )}
            />

            {error ? (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            ) : null}

            <Button variant="contained" type="submit" disabled={!tokenOk || loading}>
              {loading ? 'Guardando...' : 'Guardar contraseña'}
            </Button>

            <Link to="/login" className="text-sm text-purple-700 hover:underline">
              Volver a login
            </Link>
          </form>
        )}
      </Paper>
    </div>
  )
}

