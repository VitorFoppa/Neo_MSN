import { create } from "zustand"

import { friendApi } from "../api/friendApi"
import type { Friend } from "../types/friend"
import { useChatStore } from "./chatStore"

type FriendStore = {
  friends: Friend[]
  requests: Friend[]
  onlineUsers: string[]
  userStatuses: Record<string, string>

  setUserStatus: (
    userId: string,
    status: string
  ) => void

  loadFriends: () => Promise<void>
  loadRequests: () => Promise<void>
  loadOnlineFriends: () => Promise<void>
  loadStatuses: () => Promise<void>
  

  setUserOnline: (
    userId: string
  ) => void

  setUserOffline: (
    userId: string
  ) => void

  sendRequest: (
    email: string
  ) => Promise<void>

  acceptRequest: (
    id: string
  ) => Promise<void>

  rejectRequest: (
    id: string
  ) => Promise<void>
}

export const useFriendStore =
  create<FriendStore>((set) => ({
    friends: [],
    requests: [],
    onlineUsers: [],
    userStatuses: {},

    setUserStatus: (
    userId,
    status
  ) =>
    set((state) => ({
      userStatuses: {
        ...state.userStatuses,
        [userId]: status,
      },
    })),

    loadOnlineFriends: async () => {

  const onlineUsers =
    await friendApi.getOnlineFriends()

  console.log(
    "ONLINE USERS:",
    onlineUsers
  )

  set({
    onlineUsers,
  })
},
    loadFriends: async () => {
      const friends =
        await friendApi.getFriends()

      set({ friends })
    },

    loadRequests: async () => {
      const requests =
        await friendApi.getRequests()

      set({ requests })
    },

    setUserOnline: (userId) =>
    set((state) => ({
      onlineUsers: [
        ...new Set([
          ...state.onlineUsers,
          userId,
        ]),
      ],
    })),

  setUserOffline: (userId) =>
    set((state) => ({
      onlineUsers:
        state.onlineUsers.filter(
          (id) => id !== userId
        ),
    })),

    sendRequest: async (
      email
    ) => {
      await friendApi.sendRequest(email)
    },

    acceptRequest: async (id) => {
      await friendApi.accept(id)

      await useChatStore
        .getState()
        .loadConversations()

      const friends =
        await friendApi.getFriends()

      const requests =
        await friendApi.getRequests()

      set({
        friends,
        requests,
      })
    },

    loadStatuses: async () => {

  const statuses =
    await friendApi.getStatuses()

  console.log(
    "STATUSES:",
    statuses
  )

  set({
    userStatuses: statuses,
  })
},

    rejectRequest: async (
      id
    ) => {
      await friendApi.reject(id)

      const requests =
        await friendApi.getRequests()

      set({
        requests,
      })
    },
  }))