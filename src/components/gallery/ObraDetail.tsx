import type { Comment, ObraDetails } from '@/types'
import { RatingStars } from '@/components/gallery/RatingStars'
import { CommentSection } from '@/components/gallery/CommentSection'

function ImageViewer({ image, title }: { image: string; title: string }) {
  return (
    <div className="w-full rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-white/60 dark:bg-gray-950/30">
      <img
        src={image}
        alt={title}
        className="w-full h-80 sm:h-[34rem] object-cover"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}

function TechnicalInfo({ obra }: { obra: ObraDetails }) {
  const rows = [
    ['Técnica', obra.technique],
    ['Dimensiones', obra.dimensions],
    ['Software', obra.software],
    ['Año', obra.year != null ? String(obra.year) : null],
    ['Serie', obra.series ?? null],
  ].filter((r) => r[1])

  if (rows.length === 0) return null

  return (
    <section className="mt-6" aria-label="Información técnica">
      <h3 className="text-lg font-bold tracking-tight">Información técnica</h3>
      <dl className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-3">
        {rows.map(([label, value]) => (
          <div key={label as string}>
            <dt className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</dt>
            <dd className="mt-1 text-sm text-gray-900 dark:text-gray-100">{value as string}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function ObraDetail({
  obra,
  comments,
  onAddComment,
}: {
  obra: ObraDetails
  comments: Comment[]
  onAddComment: (payload: { obraId: string; text: string }) => Promise<void>
}) {
  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <ImageViewer image={obra.image} title={obra.title} />
          </div>
          <div className="lg:col-span-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{obra.title}</h1>
            <div className="mt-2">
              <RatingStars rating={obra.rating} />
            </div>
            <p className="mt-4 text-gray-700 dark:text-gray-200 whitespace-pre-wrap">
              {obra.description}
            </p>

            <TechnicalInfo obra={obra} />

            <CommentSection obraId={obra.id} comments={comments} onAdd={onAddComment} />
          </div>
        </div>
      </div>
    </div>
  )
}

