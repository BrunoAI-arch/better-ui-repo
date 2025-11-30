import { NextResponse } from 'next/server'

export const runtime = 'edge'

const mockProjects = [
  {
    id: '1',
    name: 'Project Alpha',
    description: 'Main project for Q1 2024',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Project Beta',
    description: 'Secondary project for Q1 2024',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '3',
    name: 'Project Gamma',
    description: 'Experimental project',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
]

export async function GET() {
  try {
    return NextResponse.json(mockProjects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

