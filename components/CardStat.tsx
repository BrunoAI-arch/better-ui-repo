import { ReactNode } from 'react'

interface CardStatProps {
  title: string
  value: string | number
  description?: string
  icon?: ReactNode
}

export function CardStat({ title, value, description, icon }: CardStatProps) {
  return (
    <div className="glass-card glass-card-hover p-6 rounded-2xl border border-border/50 animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        {icon && (
          <div className="p-3.5 rounded-xl bg-primary/20 border border-primary/20 backdrop-blur-sm">
            <div className="text-primary">{icon}</div>
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
        {title}
      </h3>
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-5xl font-bold text-foreground">{value}</span>
      </div>
      {description && (
        <div className="pt-3 border-t border-border/50">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {description}
          </span>
        </div>
      )}
    </div>
  )
}

