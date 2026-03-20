import { Link } from 'react-router-dom'

function HeroBanner() {
  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          Exposición Virtual de Obras de Dibujo Digital
        </h1>
        <p className="mt-4 text-gray-700 dark:text-gray-200 max-w-2xl">
          Un espacio para mostrar, comentar y conectar con procesos creativos.
        </p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <Link
            to="/galeria"
            className="inline-flex items-center justify-center rounded px-4 py-2 bg-purple-600 text-white hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            Ver Galería
          </Link>
          <Link
            to="/proceso"
            className="inline-flex items-center justify-center rounded px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            Explorar Proceso
          </Link>
        </div>
      </div>
    </section>
  )
}

function ProjectDescription() {
  return (
    <section className="w-full bg-gray-50/60 dark:bg-gray-900/40 border-t border-gray-200/70 dark:border-gray-800/70">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div className="rounded-lg border border-gray-200 bg-white dark:bg-gray-950/50 p-5">
          <h2 className="font-semibold">Obras</h2>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            Descubre obras y detalles técnicos en un formato claro y rápido.
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white dark:bg-gray-950/50 p-5">
          <h2 className="font-semibold">Comentarios</h2>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            Comenta y califica para enriquecer la comunidad.
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white dark:bg-gray-950/50 p-5">
          <h2 className="font-semibold">Admin</h2>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            Panel protegido para editar contenido y gestionar archivos.
          </p>
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="w-full">
      <div className="max-w-6xl mx-auto px-4 py-10 flex items-center justify-between gap-4 flex-wrap">
        <p className="text-gray-700 dark:text-gray-200">
          ¿Listo para ver tu próxima inspiración?
        </p>
        <Link
          to="/login"
          className="inline-flex items-center justify-center rounded px-4 py-2 bg-purple-600 text-white hover:bg-purple-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          Iniciar sesión
        </Link>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroBanner />
      <ProjectDescription />
      <CallToAction />
    </div>
  )
}

