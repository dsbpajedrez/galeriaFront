export function ConceptPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight">Conceptualización</h2>
      <p className="mt-2 text-gray-700 dark:text-gray-200 max-w-2xl">
        Análisis conceptual: intención, composición, narrativa visual y coherencia técnica.
      </p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-950/30 p-6">
          <h3 className="font-bold">Intención</h3>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            ¿Qué emoción o idea busca comunicar la obra?
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-950/30 p-6">
          <h3 className="font-bold">Composición</h3>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
            Cómo se organiza la mirada: foco, ritmo y jerarquía.
          </p>
        </div>
      </div>
    </section>
  )
}

