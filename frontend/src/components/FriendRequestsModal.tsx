import { useEffect, useState } from "react"
import { friendApi } from "../api/friendApi"

type Props = {
  onClose: () => void
}

export function FriendRequestsModal({
  onClose,
}: Props) {

  const [requests, setRequests] =
    useState<any[]>([])

  async function loadRequests() {

    const data =
      await friendApi.getRequests()

    setRequests(data)
  }

  useEffect(() => {
    loadRequests()
  }, [])

  async function accept(
    id: string
  ) {

    await friendApi.accept(id)

    loadRequests()
  }

  async function reject(
    id: string
  ) {

    await friendApi.reject(id)

    loadRequests()
  }

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        flex
        items-center
        justify-center
        z-50
      "
    >

      <div
        className="
          w-full
          max-w-xl
          rounded-2xl
          bg-[var(--bg-secondary)]
          p-6
        "
      >

        <div
          className="
            flex
            justify-between
            mb-4
          "
        >

          <h2>
            Solicitações de amizade
          </h2>

          <button
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        {requests.length === 0 && (
          <p>
            Nenhuma solicitação.
          </p>
        )}

        {requests.map((request) => (

          <div
            key={request.id}
            className="
              flex
              justify-between
              items-center
              border-b
              py-3
            "
          >

            <div>

              <strong>
                {request.username}
              </strong>

              <div>
                {request.personalMessage}
              </div>

            </div>

            <div
              className="
                flex
                gap-2
              "
            >

              <button
                onClick={() =>
                  accept(request.id)
                }
              >
                Aceitar
              </button>

              <button
                onClick={() =>
                  reject(request.id)
                }
              >
                Recusar
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}