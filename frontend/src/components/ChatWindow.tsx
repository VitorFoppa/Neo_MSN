import { useEffect, useRef, useState } from "react"

import {
  subscribeConversation,
  subscribeTyping,
} from "../api/websocket"

import { ChatHeader } from "./ChatHeader"
import { MessageBubble } from "./MessageBubble"
import { MessageInput } from "./MessageInput"
import { TypingIndicator } from "./TypingIndicator"

import { useChatStore } from "../store/chatStore"
import { useFriendStore } from "../store/friendStore"
import { sendNudge, subscribeNudge } from "../api/websocket"
import { useNotificationStore } from "../store/notificationStore"

export default function ChatWindow() {

  const handleNudge = () => {

  const userId =
    localStorage.getItem("userId")

  if (
    !userId ||
    !selectedConversation
  ) {
    return
  }

  sendNudge(
    selectedConversation.id,
    userId
  )
}

  const userStatuses =
  useFriendStore(
    (state) => state.userStatuses
  )

  const messages =
    useChatStore(
      (state) => state.messages
    )

  const [shake, setShake] =
    useState(false)

  const appendMessage =
    useChatStore(
      (state) => state.appendMessage
    )

  const selectedConversation =
    useChatStore(
      (state) => state.selectedConversation
    )

  const onlineUsers =
    useFriendStore(
      (state) => state.onlineUsers
    )

  const userId =
    localStorage.getItem("userId")

  const [isTyping, setIsTyping] =
    useState(false)

  const messagesEndRef =
    useRef<HTMLDivElement>(null)

  useEffect(() => {

      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      })

    }, [messages])

  useEffect(() => {

    if (!selectedConversation)
      return

    subscribeConversation(
      selectedConversation.id,
      (message) => {

  appendMessage(message)

  if (
    message.senderId !== userId
  ) {

    useNotificationStore
      .getState()
      .addNotification(
        message.content
      )

  }

}
    )

    subscribeNudge(
      selectedConversation.id,
      () => {

        setShake(true)

        setTimeout(() => {
          setShake(false)
        }, 800)

      }
    )

    subscribeTyping(
      selectedConversation.id,
      (typing) => {

        if (
          typing.userId === userId
        ) {
          return
        }

        setIsTyping(true)

        setTimeout(() => {
          setIsTyping(false)
        }, 2000)
      }
    )

  }, [
    selectedConversation,
    appendMessage,
    userId,
  ])

  if (!selectedConversation) {
    return (
      <div className="flex flex-1 items-center justify-center">
        Selecione um contato
      </div>
    )
  }

  const participant =
    selectedConversation.participants.find(
      (p) => p.id !== userId
    )

  if (!participant) return null

  return (
    <div
  className={`
    flex
    h-full
    max-h-full
    flex-1
    flex-col
    overflow-hidden
    ${shake ? "animate-nudge" : ""}
  `}
>

      <ChatHeader
        username={participant.username}
        profilePicture={
          participant.profilePicture
        }
        status={
          userStatuses[participant.id] ||
          (
            onlineUsers.includes(
              participant.id
            )
              ? "ONLINE"
              : "INVISIBLE"
          )
        }
        onNudge={handleNudge}
      />

      <div className="flex-1 min-h-0 space-y-4 overflow-y-auto p-6">

        {messages.map(
          (message) => (
            <MessageBubble
  key={message.id}
  content={message.content}
  type={message.type}
  attachmentUrl={
    message.attachmentUrl
  }
  own={
    message.senderId === userId
  }
  senderName={
    message.senderUsername
  }
  senderProfilePicture={
    message.senderProfilePicture
  }
/>
          )
        )}

        <TypingIndicator
          isTyping={isTyping}
        />

        <div ref={messagesEndRef} />

      </div>

      <MessageInput />

    </div>
  )
}