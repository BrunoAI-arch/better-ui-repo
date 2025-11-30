'use client'

import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'
import { Button } from '@/components/ui/button'
import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { Lead } from '@/types'

async function fetchLeads(): Promise<Lead[]> {
  const response = await fetch('/api/leads')
  if (!response.ok) {
    throw new Error('Failed to fetch leads')
  }
  return response.json()
}

export default function LeadsPage() {
  const { data: leads, isLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: fetchLeads,
  })

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    {
      key: 'createdAt',
      header: 'Created',
      render: (lead: Lead) =>
        new Date(lead.createdAt).toLocaleDateString('en-US'),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Leads"
        description="Manage your leads and contacts"
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </PageHeader>
      <DataTable data={leads ?? []} columns={columns} loading={isLoading} />
    </div>
  )
}

