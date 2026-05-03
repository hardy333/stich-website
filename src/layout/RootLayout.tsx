import type { ReactNode } from 'react'

export function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-body-base text-on-surface antialiased">
      {children}
    </div>
  )
}
