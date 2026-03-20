import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const commentSchema = z.object({
  text: z.string().min(3, 'El comentario debe tener al menos 3 caracteres.').max(500, 'Máximo 500 caracteres.'),
})

type CommentFormValues = z.infer<typeof commentSchema>

export function CommentForm({ onSubmit }: { onSubmit: (values: CommentFormValues) => Promise<void> | void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: { text: '' },
  })

  return (
    <form
      className="mt-4 flex flex-col gap-3"
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values)
        reset()
      })}
    >
      <label className="text-sm font-medium text-gray-800 dark:text-gray-100" htmlFor="comment-text">
        Tu comentario
      </label>
      <textarea
        id="comment-text"
        rows={4}
        className={[
          'w-full rounded-lg border px-3 py-2 bg-white dark:bg-gray-950',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500',
          errors.text ? 'border-red-500' : 'border-gray-200 dark:border-gray-800',
        ].join(' ')}
        aria-invalid={errors.text ? 'true' : 'false'}
        {...register('text')}
      />
      {errors.text ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {errors.text.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex justify-center items-center rounded px-4 py-2 bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
      >
        {isSubmitting ? 'Publicando...' : 'Publicar comentario'}
      </button>
    </form>
  )
}

