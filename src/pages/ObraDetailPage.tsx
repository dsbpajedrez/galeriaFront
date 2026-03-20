import { useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchObraById } from '@/store/slices/obrasSlice'
import { addComentario, fetchComentariosByObraId } from '@/store/slices/comentariosSlice'
import { ObraDetail } from '@/components/gallery/ObraDetail'

export function ObraDetailPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()

  const { selected: obra, loading, error } = useAppSelector((s) => s.obras)
  const commentsState = useAppSelector((s) => s.comentarios.byObraId)

  const comments = useMemo(() => {
    if (!id) return []
    return commentsState[id] ?? []
  }, [commentsState, id])

  useEffect(() => {
    if (!id) return
    dispatch(fetchObraById(id)).unwrap().catch(() => {})
  }, [dispatch, id])

  useEffect(() => {
    if (!id) return
    dispatch(fetchComentariosByObraId(id)).unwrap().catch(() => {})
  }, [dispatch, id])

  if (!id) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <p role="alert" className="text-red-600 dark:text-red-400">
          Identificador de obra inválido.
        </p>
      </div>
    )
  }

  return (
    <div>
      {loading && !obra ? (
        <div className="max-w-6xl mx-auto px-4 py-10">Cargando...</div>
      ) : error ? (
        <div className="max-w-6xl mx-auto px-4 py-10">
          <p role="alert" className="text-red-600 dark:text-red-400">
            {error}
          </p>
        </div>
      ) : obra ? (
        <ObraDetail
          obra={obra}
          comments={comments}
          onAddComment={async ({ obraId, text }) => {
            await dispatch(addComentario({ obraId, text })).unwrap()
          }}
        />
      ) : (
        <div className="max-w-6xl mx-auto px-4 py-10">No se encontró la obra.</div>
      )}
    </div>
  )
}

