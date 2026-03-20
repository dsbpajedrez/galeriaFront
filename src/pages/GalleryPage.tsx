import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchObras } from '@/store/slices/obrasSlice'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'

export function GalleryPage() {
  const dispatch = useAppDispatch()
  const { list: obras, loading, error } = useAppSelector((s) => s.obras)

  useEffect(() => {
    dispatch(fetchObras())
      .unwrap()
      .catch(() => {
        // El backend puede no estar levantado durante el desarrollo; mostramos error en UI.
      })
  }, [dispatch])

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <h2 className="text-2xl font-bold tracking-tight">Galería</h2>
        <p className="mt-2 text-gray-700 dark:text-gray-200">
          Explora las obras publicadas por la comunidad.
        </p>
        {loading ? (
          <p className="mt-6 text-gray-700 dark:text-gray-200">Cargando...</p>
        ) : error ? (
          <p className="mt-6 text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <GalleryGrid obras={obras} />
    </div>
  )
}

