import { Routes, Route, Navigate } from 'react-router-dom'

import { MainLayout } from './layouts/MainLayout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'

import { useAuthStore } from './store/authStore'

export function App() {
  const token = useAuthStore((state) => state.token)

  const isAuthenticated = !!token

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          isAuthenticated ? (
            <MainLayout>
              <Home />
            </MainLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  )
}