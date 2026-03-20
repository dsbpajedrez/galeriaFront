import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

const schema = z.object({
  email: z.string().email('Email inválido'),
  username: z.string().min(2, 'El usuario debe tener al menos 2 caracteres'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

type Values = z.infer<typeof schema>

export function RegisterForm({
  onSubmit,
  error,
}: {
  onSubmit: (values: Values) => Promise<void> | void
  error?: string | null
}) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', username: '', password: '' },
  })

  return (
    <form
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values)
      })}
      className="flex flex-col gap-4"
      aria-label="Formulario de registro"
    >
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="email"
            label="Email"
            autoComplete="email"
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
          />
        )}
      />
      <Controller
        name="username"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Usuario"
            autoComplete="username"
            error={Boolean(errors.username)}
            helperText={errors.username?.message}
          />
        )}
      />
      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="password"
            label="Contraseña"
            autoComplete="new-password"
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
          />
        )}
      />

      {error ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <Button variant="contained" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando...' : 'Crear cuenta'}
      </Button>
    </form>
  )
}

