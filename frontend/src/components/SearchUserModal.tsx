import { useState } from "react"

import { userApi } from "../api/userApi"
import { friendApi } from "../api/friendApi"

import type { UserSearch } from "../types/user"

type Props = {
  onClose: () => void
}

export function SearchUserModal({
  onClose,
}: Props) {

  const [query, setQuery] =
    useState("")

  const [users, setUsers] =
    useState<UserSearch[]>([])

  async function handleSearch() {

    if (!query.trim()) {
      setUsers([])
      return
    }

    const result =
      await userApi.searchUsers(
        query
      )

    setUsers(result)
  }

  async function addFriend(
    email: string
  ) {

    await friendApi.sendRequest(
      email
    )

    alert(
      "Solicitação enviada!"
    )
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/60
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-2xl
          border
          border-[var(--border-color)]
          bg-[var(--bg-secondary)]
          p-6
        "
      >

        <div className="mb-4 flex justify-between">

          <h2>
            Adicionar amigo
          </h2>

          <button
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <div className="flex gap-2">

          <input
            value={query}
            onChange={(e) =>
              setQuery(
                e.target.value
              )
            }
            className="
              flex-1
              rounded-lg
              border
              p-2
            "
            placeholder="Pesquisar usuário"
          />

          <button
            onClick={handleSearch}
          >
            Buscar
          </button>

        </div>

        <div className="mt-4 space-y-3">

          {users.map((user) => (

            <div
              key={user.id}
              className="
                flex
                items-center
                justify-between
              "
            >

              <div>

                <strong>
                  {user.username}
                </strong>

                <div
                  className="
                    text-sm
                    opacity-70
                  "
                >
                  {user.personalMessage}
                </div>

              </div>

              <button
                onClick={() =>
                  addFriend(
                    user.email
                  )
                }
              >
                Adicionar
              </button>

            </div>

          ))}

        </div>

      </div>
    </div>
  )
}