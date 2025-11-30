export interface Lead {
  id: string
  email: string
  name: string | null
  createdAt: Date
  updatedAt: Date
}

export interface Automation {
  id: string
  name: string
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  name: string
  description: string | null
  createdAt: Date
  updatedAt: Date
}

export interface User {
  id: string
  email: string
  name: string | null
  createdAt: Date
  updatedAt: Date
}

