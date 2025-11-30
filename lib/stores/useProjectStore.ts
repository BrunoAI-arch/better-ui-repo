import { create } from 'zustand'
import { Project } from '@/types'

interface ProjectState {
  items: Project[]
  loading: boolean
  fetchItems: () => Promise<void>
}

export const useProjectStore = create<ProjectState>((set) => ({
  items: [],
  loading: false,
  fetchItems: async () => {
    set({ loading: true })
    try {
      const response = await fetch('/api/projects')
      const data = await response.json()
      set({ items: data, loading: false })
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      set({ loading: false })
    }
  },
}))

