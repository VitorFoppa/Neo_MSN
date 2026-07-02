import { useEffect } from "react"

import {
  connectWebSocket,
  disconnectWebSocket,
  subscribeNotifications,
  subscribeStatus,
  sendStatus,
} from "../api/websocket"

import { useFriendStore } from "../store/friendStore"
import { NotificationContainer } from "../components/NotificationContainer"
import { useNotificationStore } from "../store/notificationStore"
import { useChatStore } from "../store/chatStore"
import { authApi } from "../api/authApi"
import { useAuthStore } from "../store/authStore"

export function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const setUserStatus =
    useFriendStore(
      (state) => state.setUserStatus
    )

  const setUserOnline =
    useFriendStore(
      (state) => state.setUserOnline
    )

  const setUserOffline =
    useFriendStore(
      (state) => state.setUserOffline
    )

  useEffect(() => {

    const userId =
      localStorage.getItem("userId")

    if (!userId) return

    const loadData =
      async () => {

        const store =
          useFriendStore.getState()

        await store.loadOnlineFriends()
        await store.loadStatuses()

        const profile =
          await authApi.getMe()

        useAuthStore
          .getState()
          .setProfile(
            profile.nickname,
            profile.personalMessage
          )

      }

    loadData()

    connectWebSocket(

      userId,

      (presence) => {

        if (presence.online) {

          setUserOnline(
            presence.userId
          )

        } else {

          setUserOffline(
            presence.userId
          )

        }

      },

      () => {

        const savedStatus =
          localStorage.getItem(
            "status"
          ) || "ONLINE"

        sendStatus(
          userId,
          savedStatus
        )

        subscribeStatus(
          (statusEvent) => {

            setUserStatus(
              statusEvent.userId,
              statusEvent.status
            )

          }
        )

        subscribeNotifications(
          userId,
          (message) => {

            const currentConversation =
              useChatStore.getState()
                .selectedConversation

            if (
              currentConversation?.id ===
              message.conversationId
            ) {
              return
            }

            useChatStore
              .getState()
              .incrementUnread(
                message.conversationId
              )

            useNotificationStore
              .getState()
              .addNotification(
                `${message.senderEmail}: ${message.content}`
              )
          }
        )
      }
    )

    return () => {

      disconnectWebSocket(
        userId
      )

    }

  }, [])

  return (
    <div
      className="
        min-h-screen
        bg-[var(--bg-primary)]
        text-[var(--text-primary)]
      "
    >
      {children}

      <NotificationContainer />
    </div>
  )
}