import { useState } from 'react'
import { useRef } from "react"
import { useChatStore } from '../store/chatStore'
import { sendTyping } from "../api/websocket"

export function MessageInput() {
  const [message, setMessage] = useState('')
  const fileInputRef =
  useRef<HTMLInputElement>(null)

const { sendMessage, uploadImage } =
  useChatStore()

  function handleSendMessage() {
    if (!message.trim()) return
    sendMessage(message)
    setMessage('')
  }

  async function handleFileChange(
  event: React.ChangeEvent<HTMLInputElement>
) {

  const file =
    event.target.files?.[0]

  if (!file) {
    return
  }

  await uploadImage(file)

  event.target.value = ""
}

  return (
    <div className="flex flex-col border-t border-[var(--border-color)] bg-transparent transition-all duration-300">
      
      {/* 🛠️ BARRA DE FERRAMENTAS SECUNDÁRIA (Exclusiva do MSN Clássico) */}
      <div className="msn-toolbar hidden items-center gap-4 px-4 py-1.5 border-b border-[#7ca7e8] bg-[#f0f7fe] text-xs font-sans text-[#002e7a]">
        <span className="cursor-pointer hover:underline font-bold text-sm">A<span className="text-[9px] font-normal ml-0.5">▼</span></span>
        <span className="cursor-pointer hover:underline flex items-center gap-1">😊 Emoticons</span>
        <span className="cursor-pointer hover:underline flex items-center gap-1">⚡ Atenção</span>
      </div>

      {/* ⚡ DECK DE INVASÃO DA NETRUN (Exclusivo do Cyberpunk) */}
      <div className="cyber-hud-line hidden px-4 py-1 bg-[#030305] text-[9px] text-[#ff0055] border-b border-[#ff0055] font-mono tracking-widest">
        SYS.LOC // CORE_INPUT_LINK_ESTABLISHED // ENCRYPT: ACTIVE
      </div>

      {/* Área Principal do Input */}
      <div className="flex gap-3 p-4 items-center">
        <input
          type="text"
          placeholder="Digite sua mensagem..."
          value={message}
          onChange={(e) => {

  setMessage(
    e.target.value
  )

  const conversationId =
    useChatStore
      .getState()
      .selectedConversation?.id

  const userId =
    localStorage.getItem(
      "userId"
    )

  if (
    conversationId &&
    userId
  ) {
    sendTyping(
      conversationId,
      userId
    )
  }
}}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSendMessage()
            }
          }}
          style={{
            borderRadius: 'var(--input-radius)',
            backgroundColor: 'var(--input-bg)',
            borderColor: 'var(--input-border)',
            color: 'var(--input-text)',
          }}
          className="
            flex-1
            border
            px-4
            py-3
            outline-none
            transition-all
            duration-200
          "
        />

        <button
            onClick={() =>
              fileInputRef.current?.click()
            }
            className="
              px-4
              py-3
              border
              rounded-xl
              hover:brightness-110
            "
          >
            📷
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

        <button
          onClick={handleSendMessage}
          style={{
            backgroundColor: 'var(--btn-send-bg)',
            color: 'var(--btn-send-text)',
            borderRadius: 'var(--btn-send-radius)',
            boxShadow: 'var(--btn-send-shadow)',
          }}
          className="
            px-6
            py-3
            font-bold
            transition-all
            duration-200
            hover:brightness-110
            active:scale-95
          "
        >
          Enviar
        </button>
      </div>
    </div>
  )
}