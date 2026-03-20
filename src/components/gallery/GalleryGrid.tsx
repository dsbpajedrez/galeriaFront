import type { ObraSummary } from '@/types'
import { ObraCard } from '@/components/gallery/ObraCard'

export function GalleryGrid({ obras }: { obras: ObraSummary[] }) {
  return (
    <section aria-label="Galería de obras">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {obras.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-200">No hay obras para mostrar.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {obras.map((obra) => (
              <ObraCard key={obra.id} obra={obra} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

