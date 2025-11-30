'use client'

import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'
import { Switch } from '@/components/ui/switch'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Automation } from '@/types'

async function fetchAutomations(): Promise<Automation[]> {
  const response = await fetch('/api/automations')
  if (!response.ok) {
    throw new Error('Failed to fetch automations')
  }
  return response.json()
}

async function toggleAutomation(id: string, active: boolean) {
  const response = await fetch('/api/automations/toggle', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, active }),
  })
  if (!response.ok) {
    throw new Error('Failed to toggle automation')
  }
  return response.json()
}

export default function AutomationsPage() {
  const queryClient = useQueryClient()
  const { data: automations, isLoading } = useQuery({
    queryKey: ['automations'],
    queryFn: fetchAutomations,
  })

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      toggleAutomation(id, active),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['automations'] })
    },
  })

  const columns = [
    { key: 'name', header: 'Name' },
    {
      key: 'active',
      header: 'Status',
      render: (automation: Automation) => (
        <div className="flex items-center gap-2">
          <Switch
            checked={automation.active}
            onCheckedChange={(checked) =>
              toggleMutation.mutate({ id: automation.id, active: checked })
            }
          />
          <span className="text-sm">
            {automation.active ? 'Active' : 'Inactive'}
          </span>
        </div>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (automation: Automation) =>
        new Date(automation.createdAt).toLocaleDateString('en-US'),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Automations"
        description="Manage your workflow automations"
      />
      <DataTable
        data={automations ?? []}
        columns={columns}
        loading={isLoading}
      />
    </div>
  )
}

