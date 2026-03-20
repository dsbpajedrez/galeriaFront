import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

const schema = z.object({
  email: z.string().email('Email inválido'),
  message: z.string().min(3, 'Mensaje muy corto').max(1000, 'Máximo 1000 caracteres'),
})

type Values = z.infer<typeof schema>

export function ContactForm({ onSubmit }: { onSubmit: (values: Values) => Promise<void> | void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', message: '' },
  })

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values)
      })}
      aria-label="Formulario de contacto"
    >
      <TextField
        label="Email"
        type="email"
        {...register('email')}
        error={Boolean(errors.email)}
        helperText={errors.email?.message}
      />
      <TextField
        label="Mensaje"
        multiline
        rows={4}
        {...register('message')}
        error={Boolean(errors.message)}
        helperText={errors.message?.message}
      />
      <Button variant="contained" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Enviando...' : 'Enviar'}
      </Button>
    </form>
  )
}

