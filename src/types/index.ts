export type UserRole = 'user' | 'admin'

export type User = {
  id: string
  email: string
  username: string
  role: UserRole
  avatar?: string | null
}

export type AuthState = {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

export type ObraSummary = {
  id: string
  title: string
  image: string
  rating: number
  comments_count: number
}

export type ObraDetails = ObraSummary & {
  description: string
  technique?: string
  dimensions?: string
  software?: string
  year?: number
  series?: string
}

export type ObrasState = {
  list: ObraSummary[]
  selected: ObraDetails | null
  loading: boolean
  error: string | null
}

export type Comment = {
  id: string
  user: Pick<User, 'id' | 'username' | 'avatar'>
  text: string
  date: string
}

export type ComentariosState = {
  byObraId: Record<string, Comment[]>
  loading: boolean
}

export type UiNotification = {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

export type UiState = {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
  notifications: UiNotification[]
}

