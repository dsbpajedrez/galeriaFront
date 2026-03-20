import { Typography } from '@mui/material'

function AdminSidebar() {
  return (
    <aside className="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white/60 dark:bg-gray-950/30">
      <Typography variant="subtitle1" fontWeight={700}>
        Panel Admin
      </Typography>
      <ul className="mt-3 text-sm space-y-2 text-gray-700 dark:text-gray-200">
        <li>Contenido Home</li>
        <li>Gestión de Obras</li>
        <li>Moderación de comentarios</li>
        <li>Auditoría & analítica</li>
      </ul>
    </aside>
  )
}

function ContentEditor() {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white/60 dark:bg-gray-950/30">
      <Typography variant="h6" fontWeight={700}>
        ContentEditor
      </Typography>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
        Aquí iría el editor del contenido del CMS (por ejemplo, hero + descripción).
      </p>
    </div>
  )
}

function FileUploader() {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white/60 dark:bg-gray-950/30">
      <Typography variant="h6" fontWeight={700}>
        FileUploader
      </Typography>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
        Subir/reemplazar imágenes de obras se conectará al endpoint del backend.
      </p>
    </div>
  )
}

function CommentsModerator() {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white/60 dark:bg-gray-950/30">
      <Typography variant="h6" fontWeight={700}>
        CommentsModerator
      </Typography>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
        Moderación de comentarios (listar/editar/eliminar) para admins.
      </p>
    </div>
  )
}

function Analytics() {
  return (
    <div className="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white/60 dark:bg-gray-950/30">
      <Typography variant="h6" fontWeight={700}>
        Analytics
      </Typography>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
        Se mostrarán métricas y auditoría (logs) cuando el backend esté listo.
      </p>
    </div>
  )
}

export function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 w-full">
      <Typography variant="h4" fontWeight={800} className="tracking-tight">
        AdminDashboard
      </Typography>
      <p className="mt-2 text-gray-700 dark:text-gray-200">
        Área protegida para administradores.
      </p>

      <div className="mt-6 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <AdminSidebar />
        </div>
        <div className="lg:col-span-9 space-y-6">
          <ContentEditor />
          <FileUploader />
          <CommentsModerator />
          <Analytics />
        </div>
      </div>
    </div>
  )
}

