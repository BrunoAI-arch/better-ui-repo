'use client'

import { ThemeToggle } from './ThemeToggle'

export function Topbar() {
  return (
    <div className="flex h-16 items-center justify-between border-b border-border/50 glass-card px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-foreground">Workspace</h2>
      </div>
      <div className="flex items-center gap-4">
        <ThemeToggle />
      </div>
    </div>
  )
}

