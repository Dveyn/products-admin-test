import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginForm } from './features/auth/ui/LoginForm'
import { ProtectedRoute } from './features/auth/ui/ProtectedRoute'
import { useAuthStore } from './features/auth/store/auth.store'
import { HomePage } from './pages/HomePage'
import { Toast } from './shared/ui'
import './App.css'

function App() {
  useEffect(() => {
    useAuthStore.getState().hydrate()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </BrowserRouter>
  )
}

function LoginPage() {
  const token = useAuthStore((s) => s.token)
  const hydrated = useAuthStore((s) => s.hydrated)

  if (!hydrated) {
    return null
  }

  if (token) {
    return <Navigate to="/" replace />
  }

  return <LoginForm />
}

export default App
