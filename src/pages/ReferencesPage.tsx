export function ReferencesPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight">Referencias</h2>
      <p className="mt-2 text-gray-700 dark:text-gray-200">
        Artistas e influencias que alimentan el proceso creativo.
      </p>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {['Artista 1', 'Artista 2', 'Artista 3'].map((name) => (
          <div key={name} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-950/30 p-6">
            <h3 className="font-bold">{name}</h3>
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
              Referencia temática: color, estructura o ritmo visual.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

