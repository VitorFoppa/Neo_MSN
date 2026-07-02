import { useEffect, useState } from "react"

import { useFriendStore } from "../store/friendStore"
import { conversationApi } from "../api/conversationApi"
import { useChatStore } from "../store/chatStore"

type Props = {
  onClose: () => void
}

export function CreateGroupModal({
  onClose,
}: Props) {

  const [name, setName] =
    useState("")

  const {
    friends,
    loadFriends,
  } = useFriendStore()

  const {
    loadConversations,
    selectConversation,
  } = useChatStore()

  const [
    selectedUsers,
    setSelectedUsers,
  ] = useState<string[]>([])

  useEffect(() => {

    loadFriends()

  }, [])

  const toggleUser = (
    userId: string
  ) => {

    setSelectedUsers(
      (current) =>

        current.includes(userId)

          ? current.filter(
              id => id !== userId
            )

          : [
              ...current,
              userId,
            ]

    )

  }

  const handleCreateGroup = async () => {

  if (!name.trim()) {
    return
  }

  if (selectedUsers.length === 0) {
    return
  }

  const conversation =
    await conversationApi.createGroup(
      name,
      selectedUsers
    )

  await loadConversations()

  await selectConversation(
    conversation
  )

  onClose()
}

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div
        className="
          w-[500px]
          rounded-xl
          bg-[var(--bg-secondary)]
          p-6
        "
      >

        <h2
          className="
            text-xl
            font-bold
            mb-5
          "
        >
          Criar Grupo
        </h2>

        <input
          placeholder="Nome do grupo"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          className="
            w-full
            p-2
            rounded
            mb-5
            bg-[var(--bg-primary)]
          "
        />

        <div
  className="
    mb-5
    max-h-72
    overflow-y-auto
    space-y-2
  "
>

  {friends.map(friend => (

    <button
      key={friend.userId}
      type="button"
      onClick={() =>
        toggleUser(
          friend.userId
        )
      }
      className={`
        w-full
        flex
        items-center
        justify-between
        rounded-lg
        p-3
        transition

        ${
          selectedUsers.includes(
            friend.userId
          )
            ? "bg-indigo-600"
            : "bg-[var(--bg-primary)]"
        }
      `}
    >

      <div>

        <div>

          {friend.username}

        </div>

        <div
          className="
            text-xs
            opacity-70
          "
        >
          {friend.email}
        </div>

      </div>

      <div>

              {selectedUsers.includes(
                friend.userId
              )
                ? "✓"
                : ""}

            </div>

          </button>

        ))}

      </div>

        <div className="flex justify-end gap-2">

          <button
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            onClick={handleCreateGroup}
            className="
              px-4
              py-2
              rounded
              bg-indigo-600
            "
          >
            Criar
          </button>

        </div>

      </div>

    </div>
  )
}