import { motion } from "framer-motion"

type TypingIndicatorProps = {
  isTyping: boolean
}

export function TypingIndicator({
  isTyping,
}: TypingIndicatorProps) {

  if (!isTyping) {
    return null
  }

  return (
    <div className="flex items-center gap-2 px-2">
      <span className="text-sm opacity-70">
        digitando
      </span>

      <div className="flex gap-1">
        {[0, 1, 2].map((dot) => (
          <motion.div
            key={dot}
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
              delay: dot * 0.15,
            }}
            className="
              h-2
              w-2
              rounded-full
              bg-[var(--accent)]
            "
          />
        ))}
      </div>
    </div>
  )
}