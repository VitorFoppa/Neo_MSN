import { ContactCard } from './ContactCard'
import { useChatStore } from '../store/chatStore'
import { useEffect, useState } from "react"
import { useFriendStore } from "../store/friendStore"
import { sendStatus } from "../api/websocket"
import { useAuthStore } from "../store/authStore"
import { authApi } from "../api/authApi"
import { userApi } from "../api/userApi"
import { SearchUserModal } from "./SearchUserModal"
import { CreateGroupModal } from "./CreateGroupModal"

export function Sidebar() {
  const nickname = useAuthStore((state) => state.nickname)
  const personalMessage = useAuthStore((state) => state.personalMessage)
  const setProfile = useAuthStore((state) => state.setProfile)
  const profilePicture = useAuthStore((state) => state.profilePicture)
  const setProfilePicture = useAuthStore((state) => state.setProfilePicture)

  const [showProfileModal, setShowProfileModal] = useState(false)
  const [editNickname, setEditNickname] = useState("")
  const [editMessage, setEditMessage] = useState("")
  const [email, setEmail] = useState("")
  const [myStatus, setMyStatus] = useState(
    localStorage.getItem("status") || "ONLINE"
  )
  const [showSearchModal, setShowSearchModal] =
  useState(false)

  const [showCreateGroupModal, setShowCreateGroupModal] =
  useState(false)

  const { conversations, selectConversation, unreadCounts } = useChatStore()
  const {
    requests,
    onlineUsers,
    userStatuses,
    loadFriends,
    loadRequests,
    sendRequest,
    acceptRequest,
    rejectRequest,
  } = useFriendStore()

  useEffect(() => {
    loadFriends()
    loadRequests()
  }, [])

  return (
    <>
      <aside
        className="
          flex
          h-full
          w-[320px]
          flex-col
          border-r
          border-[var(--border-color)]
          bg-[var(--sidebar-bg)]
          text-[var(--text-primary)]
          transition-all
          duration-300
        "
      >
        {/* Perfil MSN / HUD Cyberpunk / Modern Header */}
        <div className="msn-profile-header flex items-center gap-3">
          
          {/* Avatar Interativo com Suporte a .msn-avatar-rect */}
          <label 
            className="
              msn-avatar-rect
              group
              relative
              h-12
              w-12
              shrink-0
              cursor-pointer
              border
              border-[var(--input-border)]
              bg-[var(--input-bg)]
              p-0.5
              shadow-sm
              transition-all
            "
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const response = await userApi.uploadProfilePicture(file)
                setProfilePicture(response.imageUrl)
              }}
            />
            <div className="h-full w-full overflow-hidden flex items-center justify-center relative">
              {profilePicture ? (
                <img
                  src={`http://localhost:8080${profilePicture}`}
                  alt="avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-lg">
                  😎
                </div>
              )}
              {/* Overlay sutil para indicar ação de upload */}
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-[9px] uppercase tracking-wider text-[var(--text-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                Mudar
              </div>
            </div>
          </label>

          {/* Dados Textuais do Cabeçalho */}
          <div className="flex flex-col min-w-0 flex-1 gap-1">
            <div className="flex items-center justify-between gap-1">
              <span className="font-bold text-xs truncate">
                {nickname || "Sem Nick"}
              </span>

              <button
                onClick={() => {
                  setEditNickname(nickname || "")
                  setEditMessage(personalMessage || "")
                  setShowProfileModal(true)
                }}
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                ✏️
              </button>
            </div>

            <select
              value={myStatus}
              className="w-full outline-none cursor-pointer"
              onChange={(e) => {
                const status = e.target.value
                setMyStatus(status)
                localStorage.setItem("status", status)
                const userId = localStorage.getItem("userId")
                if (!userId) return
                sendStatus(userId, status)
              }}
            >
              <option value="ONLINE">🟢 Online</option>
              <option value="AWAY">🟡 Ausente</option>
              <option value="BUSY">🔴 Ocupado</option>
              <option value="INVISIBLE">⚫ Invisível</option>
            </select>

            <span className="text-[11px] opacity-80 truncate block">
              {personalMessage || "Sem mensagem pessoal"}
            </span>
          </div>
        </div>

        <button
          onClick={() =>
            setShowSearchModal(true)
          }
          className="
            w-full
            p-2
            text-sm
            font-bold
            mb-2
            transition-all
            bg-[var(--accent)]
            text-black
            rounded-[var(--btn-send-radius)]
          "
        >
          🔍 Procurar usuário
        </button>

        <button
          onClick={() =>
            setShowCreateGroupModal(true)
          }
          className="
            w-full
            p-2
            text-sm
            font-bold
            mb-2
            transition-all
            bg-indigo-600
            hover:bg-indigo-500
            text-white
            rounded-[var(--btn-send-radius)]
          "
        >
          👥 Novo Grupo
        </button>

        {/* Adicionar contato */}
        <div className="p-3 border-b border-[var(--border-color)]">
          <div className="flex flex-col gap-2">
            <input
              type="text"
              placeholder="Email do contato"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                p-2
                text-sm
                outline-none
                bg-[var(--input-bg)]
                border
                border-[var(--input-border)]
                text-[var(--input-text)]
                rounded-[var(--input-radius)]
              "
            />

            <button
              onClick={async () => {
                if (!email.trim()) return
                await sendRequest(email)
                setEmail("")
              }}
              className="
                w-full
                p-2
                text-sm
                font-bold
                transition-all
                bg-[var(--btn-send-bg)]
                text-[var(--btn-send-text)]
                border
                border-[var(--input-border)]
                rounded-[var(--btn-send-radius)]
                shadow-[var(--btn-send-shadow)]
              "
            >
              Adicionar contato
            </button>
          </div>
        </div>

        {/* Título da Lista (Ocultado automaticamente no MSN pela classe .msn-hide) */}
        <div className="msn-hide px-4 pt-4 pb-2 text-[10px] font-bold uppercase tracking-wider opacity-60">
          Direct Messages
        </div>

        {/* Solicitações Pendentes */}
        {requests.length > 0 && (
          <div className="px-3 pb-3 border-b border-[var(--border-color)]/30">
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wide opacity-80">
              Solicitações ({requests.length})
            </h3>

            <div className="space-y-2 max-h-[130px] overflow-y-auto">
              {requests.map((request) => (
                <div
                  key={request.id}
                  className="
                    rounded-[var(--input-radius)]
                    border
                    border-[var(--input-border)]
                    bg-[var(--input-bg)]
                    p-2
                  "
                >
                  <div className="text-xs font-medium truncate mb-2">
                    {request.username}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => acceptRequest(request.id)}
                      className="
                        flex-1
                        rounded-[var(--btn-send-radius)]
                        bg-green-600
                        hover:bg-green-500
                        p-1
                        text-white
                        text-xs
                        font-medium
                        transition-colors
                      "
                    >
                      Aceitar
                    </button>

                    <button
                      onClick={() => rejectRequest(request.id)}
                      className="
                        flex-1
                        rounded-[var(--btn-send-radius)]
                        bg-red-600
                        hover:bg-red-500
                        p-1
                        text-white
                        text-xs
                        font-medium
                        transition-colors
                      "
                    >
                      Recusar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Conversas Ativas */}
        <div className="flex-1 space-y-0.5 px-2 py-2 overflow-y-auto">
          {conversations.map((conversation) => {
            const userId = localStorage.getItem("userId")
            const participant = conversation.participants.find((p) => p.id !== userId)
            const unread = unreadCounts[conversation.id] || 0

            console.log(
              "PARTICIPANTS",
              conversation.participants.map(p => ({
                id: p.id,
                username: p.username,
                email: p.email
              }))
            )

            console.log(
              "CONVERSATION",
              conversation.id,
              conversation.participants
            )

             console.log(
              "PARTICIPANT",
              participant?.username,
              participant?.id,
              "STATUS:",
              participant
                ? userStatuses[participant.id]
                : "SEM PARTICIPANTE"
            )

            return (
              <div
                key={conversation.id}
                onClick={() => selectConversation(conversation)}
                className="
                  relative
                  cursor-pointer
                  rounded-[var(--input-radius)]
                  hover:bg-[var(--bg-primary)]/20
                  transition-all
                "
              >
                <ContactCard
                  name={
                    participant?.username ||
                    "Usuário"
                  }
                  profilePicture={
                    participant?.profilePicture
                  }
                  lastMessage={
                    conversation.lastMessage
                  }
                  lastMessageAt={
                    conversation.lastMessageAt
                  }
                  status={
                    participant
                      ? (
                          userStatuses[
                            participant.id
                          ] ||
                          (
                            onlineUsers.includes(
                              participant.id
                            )
                              ? "ONLINE"
                              : "INVISIBLE"
                          )
                        )
                      : "INVISIBLE"
                  }
                />

                {unread > 0 && (
                  <div
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      min-w-[18px]
                      h-[18px]
                      flex
                      items-center
                      justify-center
                      rounded-full
                      bg-[var(--accent)]
                      px-1
                      text-center
                      text-[10px]
                      font-bold
                      text-white
                    "
                  >
                    {unread}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </aside>

      {/* Modal de Customização de Diretrizes */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div
            className="
              w-[400px]
              p-5
              border
              border-[var(--border-color)]
              bg-[var(--bg-secondary)]
              rounded-[var(--window-radius)]
              shadow-[var(--window-shadow)]
            "
          >
            <h2 className="mb-4 text-base font-bold uppercase tracking-wide border-b border-[var(--border-color)]/30 pb-2">
              Editar Perfil
            </h2>

            <div className="space-y-4 mb-5">
              <div>
                <label className="block text-[10px] uppercase tracking-wider opacity-60 mb-1">Nickname</label>
                <input
                  value={editNickname}
                  onChange={(e) => setEditNickname(e.target.value)}
                  className="
                    w-full
                    p-2
                    text-sm
                    outline-none
                    bg-[var(--input-bg)]
                    border
                    border-[var(--input-border)]
                    text-[var(--input-text)]
                    rounded-[var(--input-radius)]
                  "
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider opacity-60 mb-1">Mensagem pessoal</label>
                <textarea
                  value={editMessage}
                  onChange={(e) => setEditMessage(e.target.value)}
                  rows={3}
                  className="
                    w-full
                    p-2
                    text-sm
                    outline-none
                    bg-[var(--input-bg)]
                    border
                    border-[var(--input-border)]
                    text-[var(--input-text)]
                    rounded-[var(--input-radius)]
                    resize-none
                  "
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowProfileModal(false)}
                className="
                  px-4
                  py-2
                  text-xs
                  font-medium
                  uppercase
                  tracking-wider
                  opacity-70
                  hover:opacity-100
                  transition-opacity
                "
              >
                Cancelar
              </button>

              <button
                onClick={async () => {
                  await authApi.updateProfile(editNickname, editMessage)
                  setProfile(editNickname, editMessage)
                  setShowProfileModal(false)
                }}
                className="
                  px-4
                  py-2
                  text-xs
                  font-bold
                  transition-all
                  bg-[var(--btn-send-bg)]
                  text-[var(--btn-send-text)]
                  border
                  border-[var(--input-border)]
                  rounded-[var(--btn-send-radius)]
                "
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {showSearchModal && (
        <SearchUserModal
          onClose={() =>
            setShowSearchModal(false)
          }
        />
      )}

      {showCreateGroupModal && (
        <CreateGroupModal
          onClose={() =>
            setShowCreateGroupModal(false)
          }
        />
      )}
    </>
  )
}