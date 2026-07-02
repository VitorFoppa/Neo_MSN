export type Participant = {
  id: string
  username: string
  email: string
  profilePicture: string | null
}

export type Conversation = {
  id: string

  participants: Participant[]

  createdAt: string

  lastMessage: string
  lastMessageAt: string

  groupChat: boolean

  name: string | null

  groupPicture: string |null

  ownerId: string | null

  adminIds: string[]
}

export type Message = {
  id: string

  conversationId: string

  content: string

  type: "TEXT" | "IMAGE" | "FILE"

  attachmentUrl: string | null

  senderId: string
  senderEmail: string

  senderUsername: string
  senderProfilePicture: string | null

  sentAt: string
}