'use client'

import { PageHeader } from '@/components/PageHeader'
import { CardStat } from '@/components/CardStat'
import { useQuery } from '@tanstack/react-query'
import { TrendingUp, Users, Zap, Folder } from 'lucide-react'

async function fetchStats() {
  const response = await fetch('/api/projects')
  const projects = await response.json()
  return {
    projects: projects.length,
    leads: 42,
    automations: 8,
    growth: '12%',
  }
}

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: fetchStats,
  })

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Dashboard"
        description="Overview of your workspace"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <CardStat
          title="Projects"
          value={stats?.projects ?? 0}
          description="Active projects"
          icon={<Folder className="h-5 w-5" />}
        />
        <CardStat
          title="Leads"
          value={stats?.leads ?? 0}
          description="Total leads"
          icon={<Users className="h-5 w-5" />}
        />
        <CardStat
          title="Automations"
          value={stats?.automations ?? 0}
          description="Active automations"
          icon={<Zap className="h-5 w-5" />}
        />
        <CardStat
          title="Growth"
          value={stats?.growth ?? '0%'}
          description="This month"
          icon={<TrendingUp className="h-5 w-5" />}
        />
      </div>
    </div>
  )
}

