import SockJS from "sockjs-client/dist/sockjs"
import { Client } from "@stomp/stompjs"
import type { StompSubscription } from "@stomp/stompjs"

let stompClient: Client | null = null

let messageSubscription:
  StompSubscription | null = null

let typingSubscription:
  StompSubscription | null = null

let presenceSubscription:
  StompSubscription | null = null

let nudgeSubscription:
  StompSubscription | null = null

let notificationSubscription:
  StompSubscription | null = null

let statusSubscription:
  StompSubscription | null = null

export const sendStatus = (
  userId: string,
  status: string
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  stompClient.publish({
    destination:
      "/app/presence.status",

    body: JSON.stringify({
      userId,
      status,
    }),
  })
}

export const subscribeStatus = (
  onStatus: (
    status: any
  ) => void
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  statusSubscription?.unsubscribe()

  statusSubscription =
    stompClient.subscribe(
      "/topic/status",
      (message) => {
        onStatus(
          JSON.parse(
            message.body
          )
        )
      }
    )
}

export const subscribeNudge = (
  conversationId: string,
  onNudge: () => void
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  nudgeSubscription?.unsubscribe()

  nudgeSubscription =
    stompClient.subscribe(
      `/topic/nudge/${conversationId}`,
      () => {
        onNudge()
      }
    )
}

export const sendNudge = (
  conversationId: string,
  userId: string
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  stompClient.publish({
    destination:
      "/app/chat.nudge",

    body: JSON.stringify({
      conversationId,
      userId,
    }),
  })
}

export const connectWebSocket = (
  userId: string,
  onPresence: (presence: any) => void,
  onConnected?: () => void
) => {

  if (stompClient?.connected) {
    return
  }

  const socket = new SockJS(
    "http://localhost:8080/ws"
  )

  stompClient = new Client({
    webSocketFactory: () => socket as any,
    reconnectDelay: 5000,
  })

  stompClient.onConnect = () => {

    console.log("WS conectado")

    presenceSubscription?.unsubscribe()

    presenceSubscription =
      stompClient!.subscribe(
        "/topic/presence",
        (message) => {

          onPresence(
            JSON.parse(message.body)
          )

        }
      )

    stompClient!.publish({
      destination:
        "/app/presence.connect",

      body: JSON.stringify({
        userId,
      }),
    })

    onConnected?.()
  }

  stompClient.onStompError = (
    frame
  ) => {

    console.error(
      "Erro STOMP:",
      frame.headers["message"]
    )

    console.error(frame.body)
  }

  stompClient.activate()
}

export const disconnectWebSocket = (
  userId: string
) => {

  if (
    stompClient &&
    stompClient.connected
  ) {

    stompClient.publish({
      destination:
        "/app/presence.disconnect",

      body: JSON.stringify({
        userId,
      }),
    })

    messageSubscription?.unsubscribe()
    typingSubscription?.unsubscribe()
    presenceSubscription?.unsubscribe()
    notificationSubscription?.unsubscribe()
    nudgeSubscription?.unsubscribe()
    statusSubscription?.unsubscribe()

    stompClient.deactivate()
  }

  stompClient = null

  messageSubscription = null
  typingSubscription = null
  presenceSubscription = null
  notificationSubscription = null
  nudgeSubscription = null
  statusSubscription = null
}

export const subscribeConversation = (
  conversationId: string,
  onMessage: (message: any) => void
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  messageSubscription?.unsubscribe()

  messageSubscription =
    stompClient.subscribe(
      `/topic/conversation/${conversationId}`,
      (message) => {
        onMessage(
          JSON.parse(message.body)
        )
      }
    )
}

export const subscribeTyping = (
  conversationId: string,
  onTyping: (typing: any) => void
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  typingSubscription?.unsubscribe()

  typingSubscription =
    stompClient.subscribe(
      `/topic/typing/${conversationId}`,
      (message) => {
        onTyping(
          JSON.parse(message.body)
        )
      }
    )
}

export const subscribeNotifications = (
  userId: string,
  onNotification: (
    message: any
  ) => void
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  notificationSubscription?.unsubscribe()

  notificationSubscription =
    stompClient.subscribe(
      `/topic/user/${userId}`,
      (message) => {

        onNotification(
          JSON.parse(message.body)
        )

      }
    )
}

export const sendTyping = (
  conversationId: string,
  userId: string
) => {

  if (
    !stompClient ||
    !stompClient.connected
  ) {
    return
  }

  stompClient.publish({
    destination:
      "/app/chat.typing",

    body: JSON.stringify({
      conversationId,
      userId,
    }),
  })
}

export const isWebSocketConnected =
  () => {
    return !!stompClient?.connected
  }