import { motion } from 'framer-motion'
import { Sidebar } from '../components/Sidebar'
import  ChatWindow  from '../components/ChatWindow'
import { useTheme } from '../contexts/ThemeContext'
import { useUIStore } from '../store/uiStore'
import { useEffect } from 'react'
import { useChatStore } from '../store/chatStore'
import { useFriendStore } from "../store/friendStore"

export function Home() {
  const { theme, setTheme } = useTheme()
  const { isNudging } = useUIStore()
  const { loadConversations } = useChatStore()
  const { loadOnlineFriends } = useFriendStore()

  useEffect(() => {

  loadConversations()

  loadOnlineFriends()

}, [
  loadConversations,
  loadOnlineFriends,
])

  return (
    <div className="flex min-h-screen items-center justify-center p-6 transition-colors duration-500">
      <motion.div
        animate={isNudging ? { x: [-12, 12, -12, 12, 0] } : {}}
        transition={{ duration: 0.4 }}
        style={{
          boxShadow: 'var(--window-shadow)',
          backdropFilter: 'var(--glass-effect)',
          WebkitBackdropFilter: 'var(--glass-effect)',
          borderRadius: 'var(--window-radius)',
        }}
        className="
          flex
          h-[700px]
          w-full
          max-w-[1400px]
          flex-col /* Mudou para coluna para o Header ocupar toda a largura */
          overflow-hidden
          border
          border-[var(--border-color)]
          bg-[var(--window-bg)]
          transition-all
          duration-500
        "
      >
        {/* CORREÇÃO: Cabeçalho Unificado e Perfeitamente Alinhado */}
        <header
          className="
            flex
            h-14 /* Altura fixa para garantir precisão absoluta */
            items-center
            justify-between
            border-b
            border-[var(--border-color)]
            px-6
            transition-colors
            duration-500
          "
        >
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            NeoMSN
          </h1>

          <select
            value={theme}
            onChange={(e) =>
              setTheme(e.target.value as 'classic' | 'cyberpunk' | 'modern')
            }
            className="
              rounded-lg
              border
              border-[var(--border-color)]
              bg-[var(--bg-secondary)]
              text-[var(--text-primary)]
              px-4
              py-1.5
              text-sm
              font-medium
              outline-none
              cursor-pointer
              transition-all
            "
          >
            <option value="classic">Classic (MSN)</option>
            <option value="cyberpunk">Cyberpunk</option>
            <option value="modern">Modern (Discord)</option>
          </select>
        </header>

        {/* Corpo Inferior: Onde a Sidebar e o Chat se dividem lado a lado */}
        <div className="flex flex-1 min-h-0 w-full">
          <Sidebar />
          <div className="flex flex-1 flex-col bg-transparent">
            <ChatWindow />
          </div>
        </div>
      </motion.div>
    </div>
  )
}