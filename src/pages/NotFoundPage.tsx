import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-bold tracking-tight">404</h1>
      <p className="mt-3 text-gray-700 dark:text-gray-200">
        La página que buscas no existe o no tienes permisos.
      </p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded px-4 py-2 bg-purple-600 text-white hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}

