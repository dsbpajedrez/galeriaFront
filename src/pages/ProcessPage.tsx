export function ProcessPage() {
  const steps = [
    {
      title: 'Inspiración',
      body: 'Busca referencias, analiza formas, luz y proporciones.',
    },
    {
      title: 'Boceto',
      body: 'Construye la composición y corrige el flujo visual.',
    },
    {
      title: 'Color y detalle',
      body: 'Itera con capas: valores, texturas y ajustes finos.',
    },
    {
      title: 'Revisión',
      body: 'Valida lectura, contraste y coherencia técnica.',
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight">Proceso creativo</h2>
      <p className="mt-2 text-gray-700 dark:text-gray-200">
        Un recorrido simple para explicar cómo se llega a una obra terminada.
      </p>
      <ol className="mt-8 space-y-4">
        {steps.map((s, idx) => (
          <li key={s.title} className="rounded-xl border border-gray-200 dark:border-gray-800 p-5 bg-white/60 dark:bg-gray-950/30">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-full w-10 h-10 bg-purple-600 text-white font-semibold">
                {idx + 1}
              </span>
              <h3 className="text-lg font-bold">{s.title}</h3>
            </div>
            <p className="mt-2 text-gray-700 dark:text-gray-200">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

