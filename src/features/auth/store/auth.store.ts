import { create } from 'zustand'

const AUTH_TOKEN_KEY = 'auth_token'
const AUTH_REMEMBER_KEY = 'auth_remember'

interface AuthState {
  token: string | null
  rememberMe: boolean
  hydrated: boolean
  setAuth: (token: string, rememberMe: boolean) => void
  logout: () => void
  hydrate: () => void
}

function getStorage(remember: boolean): Storage {
  return remember ? localStorage : sessionStorage
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  rememberMe: false,
  hydrated: false,
  setAuth: (token, rememberMe) => {
    const storage = getStorage(rememberMe)
    storage.setItem(AUTH_TOKEN_KEY, token)
    if (rememberMe) {
      localStorage.setItem(AUTH_REMEMBER_KEY, 'true')
      sessionStorage.removeItem(AUTH_TOKEN_KEY)
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY)
      localStorage.removeItem(AUTH_REMEMBER_KEY)
    }
    set({ token, rememberMe })
  },
  logout: () => {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    sessionStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(AUTH_REMEMBER_KEY)
    set({ token: null, rememberMe: false })
  },
  hydrate: () => {
    const rememberMe = localStorage.getItem(AUTH_REMEMBER_KEY) === 'true'
    const storage = getStorage(rememberMe)
    const token = storage.getItem(AUTH_TOKEN_KEY)
    set({ token, rememberMe, hydrated: true })
  },
}))
