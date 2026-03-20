export function RatingStars({ rating }: { rating: number }) {
  // Convertimos a un número sobre 5 para mostrar estrellas.
  const normalized = Math.max(0, Math.min(5, rating))
  const filled = Math.round(normalized)

  return (
    <div aria-label={`Rating ${normalized} de 5`} className="flex items-center gap-2">
      <span className="text-sm text-gray-600 dark:text-gray-300" aria-hidden="true">
        {[1, 2, 3, 4, 5]
          .map((i) => (i <= filled ? '★' : '☆'))
          .join(' ')}
      </span>
      <span className="text-sm text-gray-700 dark:text-gray-200">{normalized.toFixed(1)}</span>
    </div>
  )
}

