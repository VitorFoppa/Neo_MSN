import { motion } from "framer-motion"

type ContactCardProps = {
  name: string
  status?: string
  profilePicture?: string | null

  lastMessage?: string
  lastMessageAt?: string
}

export function ContactCard({
  name,
  status = "INVISIBLE",
  profilePicture,
  lastMessage,
  lastMessageAt,
}: ContactCardProps) {

  const statusColor = {
    ONLINE: "bg-green-500",
    AWAY: "bg-yellow-500",
    BUSY: "bg-red-500",
    INVISIBLE: "bg-gray-500",
  }[
    status as
      | "ONLINE"
      | "AWAY"
      | "BUSY"
      | "INVISIBLE"
  ] || "bg-gray-500"

  const statusText = {
    ONLINE: "Online",
    AWAY: "Ausente",
    BUSY: "Ocupado",
    INVISIBLE: "Offline",
  }[
    status as
      | "ONLINE"
      | "AWAY"
      | "BUSY"
      | "INVISIBLE"
  ] || "Offline"

  const formattedTime = lastMessageAt
  ? new Date(lastMessageAt)
      .toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
  : ""

  return (
    <motion.button
      whileHover={{
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="
        flex
        w-full
        items-center
        gap-3
        rounded-2xl
        border
        border-[var(--border-color)]
        p-3
        transition-all
        hover:bg-white/5
      "
    >
      <div className="relative">

        <div
  className="
    h-14
    w-14
    overflow-hidden
    rounded-full
    shadow-lg
  "
>
  {profilePicture ? (
    <img
      src={`http://localhost:8080${profilePicture}`}
      alt={name}
      className="
        h-full
        w-full
        object-cover
      "
    />
  ) : (
    <div
      className="
        flex
        h-full
        w-full
        items-center
        justify-center
        bg-[var(--accent)]
        text-xl
        font-bold
        text-black
      "
    >
      {name[0]}
    </div>
  )}
</div>

        <span
          className={`
            absolute
            bottom-0
            right-0
            h-4
            w-4
            rounded-full
            border-2
            border-black
            ${statusColor}
          `}
        />

      </div>

      <div className="flex flex-1 flex-col overflow-hidden">

  <div className="flex items-center justify-between">

    <strong className="truncate">
      {name}
    </strong>

    {formattedTime && (
      <span
        className="
          text-[11px]
          opacity-60
          ml-2
          shrink-0
        "
      >
        {formattedTime}
      </span>
    )}

  </div>

  <span
    className="
      text-sm
      opacity-70
      truncate
      max-w-[180px]
    "
  >
    {lastMessage?.trim()
      ? lastMessage
      : statusText}
  </span>

</div>
    </motion.button>
  )
}