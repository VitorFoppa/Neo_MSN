import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../api/authApi'

export function Register() {

  const navigate = useNavigate()

  const [username, setUsername] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const handleRegister = async (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    try {

      await authApi.register(
        username,
        email,
        password
      )

      alert('Conta criada com sucesso!')

      navigate('/login')

    } catch {

      alert('Erro ao criar conta')
    }
  }

  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
      "
    >
      <form
        onSubmit={handleRegister}
        className="
          flex
          w-[400px]
          flex-col
          gap-4
          rounded-2xl
          border
          border-[var(--border-color)]
          bg-[var(--window-bg)]
          p-8
          shadow-xl
        "
      >
        <h1 className="text-2xl font-bold">
          Criar Conta
        </h1>

        <input
          type="text"
          placeholder="Usuário"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          className="
            rounded-xl
            border
            border-[var(--border-color)]
            bg-transparent
            p-3
          "
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="
            rounded-xl
            border
            border-[var(--border-color)]
            bg-transparent
            p-3
          "
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="
            rounded-xl
            border
            border-[var(--border-color)]
            bg-transparent
            p-3
          "
        />

        <button
          type="submit"
          className="
            rounded-xl
            bg-[var(--accent)]
            p-3
            font-bold
            text-black
          "
        >
          Cadastrar
        </button>

        <Link
          to="/login"
          className="
            text-center
            text-sm
            opacity-70
            hover:opacity-100
          "
        >
          Já possui conta? Entrar
        </Link>
      </form>
    </div>
  )
}