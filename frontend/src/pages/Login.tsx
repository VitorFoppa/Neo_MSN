import { useState } from 'react'
import { authApi } from '../api/authApi'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await authApi.login(email, password)

      login({
        token: response.token,
        userId: response.userId,
        username: response.username,
        email: response.email,
      })

      navigate('/') // SEM reload, SEM bug

    } catch (err) {
      console.error(err)
      alert('E-mail ou senha inválidos')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="flex w-[400px] flex-col gap-4 rounded-2xl border p-8"
      >
        <h1 className="text-2xl font-bold">NeoMSN</h1>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Entrar</button>

        <Link to="/register" className="text-center text-sm opacity-70">
          Criar conta
        </Link>
      </form>
    </div>
  )
}