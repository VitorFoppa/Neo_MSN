import { motion } from 'framer-motion'

type NotificationPopupProps = {
  message: string
}

export function NotificationPopup({
  message,
}: NotificationPopupProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 100,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: 100,
      }}
      className="
        fixed
        bottom-6
        right-6
        rounded-2xl
        border
        border-[var(--border-color)]
        bg-[var(--window-bg)]
        px-6
        py-4
        shadow-2xl
        backdrop-blur-xl
      "
    >
      <strong>{message}</strong>
    </motion.div>
  )
}