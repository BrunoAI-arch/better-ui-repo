import { create } from 'zustand'
import { Automation } from '@/types'

interface AutomationState {
  items: Automation[]
  loading: boolean
  fetchItems: () => Promise<void>
}

export const useAutomationStore = create<AutomationState>((set) => ({
  items: [],
  loading: false,
  fetchItems: async () => {
    set({ loading: true })
    try {
      const response = await fetch('/api/automations')
      const data = await response.json()
      set({ items: data, loading: false })
    } catch (error) {
      console.error('Failed to fetch automations:', error)
      set({ loading: false })
    }
  },
}))

