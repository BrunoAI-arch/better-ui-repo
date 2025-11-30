import { NextResponse } from 'next/server'

export const runtime = 'edge'

const mockLeads = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
  {
    id: '3',
    email: 'bob.wilson@example.com',
    name: 'Bob Wilson',
    createdAt: new Date('2024-01-17'),
    updatedAt: new Date('2024-01-17'),
  },
]

export async function GET() {
  try {
    return NextResponse.json(mockLeads)
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, name } = body

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const newLead = {
      id: `lead-${Date.now()}`,
      email,
      name: name || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    mockLeads.push(newLead)

    return NextResponse.json(newLead, { status: 201 })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    )
  }
}

