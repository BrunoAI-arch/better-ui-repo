'use client'

import { PageHeader } from '@/components/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useQuery } from '@tanstack/react-query'
import { Workflow } from 'lucide-react'

async function fetchHubData() {
  const response = await fetch('/api/projects')
  const projects = await response.json()
  return { projects }
}

export default function HubPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['hub-data'],
    queryFn: fetchHubData,
  })

  return (
    <div>
      <PageHeader
        title="Hub"
        description="Central workspace for all your projects"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : data?.projects && data.projects.length > 0 ? (
          data.projects.map((project: any) => (
            <Card key={project.id} className="glass-card-hover animate-slide-up">
              <CardHeader>
                <CardTitle className="text-foreground">{project.name}</CardTitle>
                <CardDescription className="text-muted-foreground">{project.description || 'No description'}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Workflow className="h-4 w-4" />
                  <span>Project ID: {project.id.slice(0, 8)}</span>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-muted-foreground col-span-full">No projects found</p>
        )}
      </div>
    </div>
  )
}

