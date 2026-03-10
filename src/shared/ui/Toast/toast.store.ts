import { create } from 'zustand'

const TOAST_DURATION_MS = 3000

interface ToastState {
  message: string | null
  show: (message: string) => void
  hide: () => void
}

let hideTimeout: ReturnType<typeof setTimeout> | null = null

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  show: (message) => {
    if (hideTimeout) clearTimeout(hideTimeout)
    set({ message })
    hideTimeout = setTimeout(() => {
      set({ message: null })
      hideTimeout = null
    }, TOAST_DURATION_MS)
  },
  hide: () => {
    if (hideTimeout) clearTimeout(hideTimeout)
    hideTimeout = null
    set({ message: null })
  },
}))
