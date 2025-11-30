import { NextResponse } from 'next/server'

export const runtime = 'edge'

// Shared mock data (in production, this would be in a database)
let mockAutomations = [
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

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { id, active } = body

    if (!id || typeof active !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      )
    }

    const automation = mockAutomations.find((a) => a.id === id)
    if (!automation) {
      return NextResponse.json(
        { error: 'Automation not found' },
        { status: 404 }
      )
    }

    automation.active = active
    automation.updatedAt = new Date()

    return NextResponse.json(automation)
  } catch (error) {
    console.error('Error toggling automation:', error)
    return NextResponse.json(
      { error: 'Failed to toggle automation' },
      { status: 500 }
    )
  }
}

