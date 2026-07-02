import { create } from "zustand"

export type Notification = {
  id: string
  message: string
}

type NotificationStore = {
  notifications: Notification[]

  addNotification: (
    message: string
  ) => void

  removeNotification: (
    id: string
  ) => void
}

export const useNotificationStore =
  create<NotificationStore>((set) => ({

    notifications: [],

    addNotification: (
      message
    ) => {

      const id =
        crypto.randomUUID()

      set((state) => ({
        notifications: [
          ...state.notifications,
          {
            id,
            message,
          },
        ],
      }))

      setTimeout(() => {

        set((state) => ({
          notifications:
            state.notifications.filter(
              (n) => n.id !== id
            ),
        }))

      }, 5000)
    },

    removeNotification: (
      id
    ) =>
      set((state) => ({
        notifications:
          state.notifications.filter(
            (n) => n.id !== id
          ),
      })),
  }))