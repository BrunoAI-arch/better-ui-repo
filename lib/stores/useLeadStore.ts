import { create } from 'zustand'
import { Lead } from '@/types'

interface LeadState {
  items: Lead[]
  loading: boolean
  fetchItems: () => Promise<void>
}

export const useLeadStore = create<LeadState>((set) => ({
  items: [],
  loading: false,
  fetchItems: async () => {
    set({ loading: true })
    try {
      const response = await fetch('/api/leads')
      const data = await response.json()
      set({ items: data, loading: false })
    } catch (error) {
      console.error('Failed to fetch leads:', error)
      set({ loading: false })
    }
  },
}))

