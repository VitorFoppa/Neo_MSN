import { create } from 'zustand'
import type { Conversation, Message } from '../types/chat'

import { conversationApi } from '../api/conversationApi'
import { messageApi } from '../api/messageApi'

type ChatStore = {
  conversations: Conversation[]
  selectedConversation: Conversation | null
  messages: Message[]

  loadConversations(): Promise<void>
  selectConversation(conversation: Conversation): Promise<void>
  sendMessage(content: string): Promise<void>

  appendMessage: (message: Message) => void

  unreadCounts:
    Record<string, number>

  incrementUnread: (
    conversationId: string
  ) => void

  clearUnread: (
    conversationId: string
  ) => void

  uploadImage: (
    file: File
  ) => Promise<void>

  createGroup: (
  name: string,
    participantIds: string[]
  ) => Promise<void>
}

export const useChatStore = create<ChatStore>((set, get) => ({
  conversations: [],
  selectedConversation: null,
  messages: [],
  unreadCounts: {},

  incrementUnread: (
  conversationId
) =>
  set((state) => ({
    unreadCounts: {
      ...state.unreadCounts,
      [conversationId]:
        (state.unreadCounts[
          conversationId
        ] || 0) + 1,
    },
  })),

  clearUnread: (
  conversationId
) =>
  set((state) => ({
    unreadCounts: {
      ...state.unreadCounts,
      [conversationId]: 0,
    },
  })),

  loadConversations: async () => {
    const conversations = await conversationApi.getAll()
    set({ conversations })
  },

  createGroup: async (
  name,
  participantIds
) => {

  const conversation =
    await conversationApi.createGroup(
      name,
      participantIds
    )

  set((state) => ({
    conversations: [
      conversation,
      ...state.conversations,
    ],

    selectedConversation:
      conversation,

    messages: [],
  }))
},

  selectConversation: async (conversation) => {
  const messages =
    await messageApi.getByConversation(
      conversation.id
    )

  set((state) => ({
    selectedConversation:
      conversation,

    messages,

    unreadCounts: {
      ...state.unreadCounts,
      [conversation.id]: 0,
    },
  }))
},

  sendMessage: async (content) => {
  const state = get()

  if (!state.selectedConversation) return

  await messageApi.send(
    state.selectedConversation.id,
    content
  )
},
uploadImage: async (
  file
) => {

  const state = get()

  if (
    !state.selectedConversation
  ) {
    return
  }

  await messageApi.uploadImage(
    state.selectedConversation.id,
    file
  )
},

  appendMessage: (message) =>
  set((state) => {

    const exists =
      state.messages.some(
        (m) => m.id === message.id
      )

    if (exists) {
      return state
    }

    const updatedConversations =
      state.conversations
        .map((conversation) => {

          if (
            conversation.id !==
            message.conversationId
          ) {
            return conversation
          }

          return {
            ...conversation,
            lastMessage:
              message.type === "IMAGE"
                ? "📷 Imagem"
                : message.type === "FILE"
                ? "📄 Arquivo"
                : message.content,
            lastMessageAt: message.sentAt,
          }
        })
        .sort((a, b) => {

          const dateA =
            new Date(
              a.lastMessageAt ||
              a.createdAt
            ).getTime()

          const dateB =
            new Date(
              b.lastMessageAt ||
              b.createdAt
            ).getTime()

          return dateB - dateA
        })

    return {
      conversations:
        updatedConversations,

      messages: [
        ...state.messages,
        message,
      ],
    }
  }),
}))