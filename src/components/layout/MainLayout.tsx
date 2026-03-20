import type { ReactNode } from 'react'
import { Header } from '@/components/common/Header'
import { Footer } from '@/components/common/Footer'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  )
}

