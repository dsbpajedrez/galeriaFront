import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { ObraSummary } from '@/types'

function ObraCardImpl({ obra }: { obra: ObraSummary }) {
  return (
    <article className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-white/60 dark:bg-gray-950/30 shadow-sm hover:shadow-md transition-shadow">
      <Link to={`/obras/${obra.id}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
        <img
          src={obra.image}
          alt={obra.title}
          loading="lazy"
          decoding="async"
          className="w-full h-44 object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">{obra.title}</h3>
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 flex items-center gap-3">
            <span aria-label={`rating ${obra.rating}`}>★ {obra.rating.toFixed(1)}</span>
            <span aria-label={`${obra.comments_count} comentarios`}>{obra.comments_count} comentarios</span>
          </div>
        </div>
      </Link>
    </article>
  )
}

export const ObraCard = memo(ObraCardImpl)

