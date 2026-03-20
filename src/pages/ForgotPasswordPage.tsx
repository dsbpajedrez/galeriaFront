import { Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { forgotPassword } from '@/store/slices/authSlice'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import toast from 'react-hot-toast'

const schema = z.object({
  email: z.string().email('Email inválido'),
})

type Values = z.infer<typeof schema>

export function ForgotPasswordPage() {
  const dispatch = useAppDispatch()
  const { error, loading } = useAppSelector((s) => s.auth)

  const { control, handleSubmit, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })

  return (
    <div className="max-w-md mx-auto px-4 py-10 w-full">
      <Paper className="p-6" elevation={1}>
        <Typography variant="h5" fontWeight={700}>
          Recuperar contraseña
        </Typography>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Te enviaremos un email con un enlace para restablecer tu contraseña.
        </p>

        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={handleSubmit(async (values) => {
            try {
              await dispatch(forgotPassword(values)).unwrap()
              toast.success('Revisa tu email para continuar')
            } catch {
              toast.error('No se pudo solicitar el restablecimiento')
            }
          })}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="email"
                label="Email"
                error={Boolean(formState.errors.email)}
                helperText={formState.errors.email?.message}
              />
            )}
          />

          {error ? (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          ) : null}

          <Button variant="contained" type="submit" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar enlace'}
          </Button>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <Link to="/login" className="text-sm text-purple-700 hover:underline">
              Volver a login
            </Link>
          </div>
        </form>
      </Paper>
    </div>
  )
}

