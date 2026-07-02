;(globalThis as any).global = globalThis

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { useAuthStore } from './store/authStore'
import { ThemeProvider } from './contexts/ThemeContext'
import './index.css'

const token = localStorage.getItem('token')

if (token) {
  useAuthStore.setState({
    token,
    userId: localStorage.getItem('userId'),
    username: localStorage.getItem('username'),
    email: localStorage.getItem('email'),
  })
}

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <ThemeProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>
)