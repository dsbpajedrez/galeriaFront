import toast from 'react-hot-toast'
import type { Comment } from '@/types'
import { CommentForm } from '@/components/forms/CommentForm'

export function CommentSection({
  obraId,
  comments,
  onAdd,
}: {
  obraId: string
  comments: Comment[]
  onAdd: (payload: { obraId: string; text: string }) => Promise<void>
}) {
  return (
    <section aria-label="Comentarios de la obra" className="mt-8">
      <h3 className="text-xl font-bold tracking-tight">Comentarios</h3>

      {comments.length === 0 ? (
        <p className="mt-2 text-gray-700 dark:text-gray-200">Sé la primera persona en comentar.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {comments.map((c) => (
            <li
              key={c.id}
              className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-950/30 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{c.user.username}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{new Date(c.date).toLocaleString()}</p>
                </div>
              </div>
              <p className="mt-2 text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{c.text}</p>
            </li>
          ))}
        </ul>
      )}

      <CommentForm
        onSubmit={async (values) => {
          try {
            await onAdd({ obraId, text: values.text })
            toast.success('Comentario publicado')
          } catch {
            toast.error('No se pudo publicar el comentario')
          }
        }}
      />
    </section>
  )
}

