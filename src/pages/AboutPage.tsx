export function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight">Acerca de</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-200 max-w-3xl">
        Blog Arte es una exposición virtual enfocada en procesos de dibujo digital: desde la inspiración
        hasta la revisión final.
      </p>
      <div className="mt-8 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-950/30 p-6">
        <h3 className="font-bold">Biografía del autor</h3>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
          Aquí iría la biografía y una breve descripción del enfoque creativo.
        </p>
      </div>
    </section>
  )
}

