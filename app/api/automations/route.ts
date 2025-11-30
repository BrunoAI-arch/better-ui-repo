import { NextResponse } from 'next/server'

export const runtime = 'edge'

const mockAutomations = [
  {
    id: '1',
    name: 'Welcome Email',
    active: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '2',
    name: 'Lead Follow-up',
    active: false,
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
  },
  {
    id: '3',
    name: 'Weekly Report',
    active: true,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
]

export async function GET() {
  try {
    return NextResponse.json(mockAutomations)
  } catch (error) {
    console.error('Error fetching automations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch automations' },
      { status: 500 }
    )
  }
}

