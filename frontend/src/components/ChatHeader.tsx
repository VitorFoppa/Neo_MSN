type ChatHeaderProps = {
  username: string
  status: string
  profilePicture?: string | null
  onNudge: () => void
}

export function ChatHeader({
  username,
  status,
  profilePicture,
  onNudge,
}: ChatHeaderProps) {

  const statusText = {
  ONLINE: "🟢 Online",
  AWAY: "🟡 Ausente",
  BUSY: "🔴 Ocupado",
  INVISIBLE: "⚫ Offline",
}[status] || "⚫ Offline"

  return (
    <header
      className="
        flex
        items-center
        justify-between
        border-b
        border-[var(--border-color)]
        px-6
        py-4
        transition-colors
        duration-500
      "
    >
      <div className="flex items-center gap-3">
        <div
  className="
    h-10
    w-10
    overflow-hidden
    rounded-full
    shadow-sm
  "
>
  {profilePicture ? (
    <img
      src={`http://localhost:8080${profilePicture}`}
      alt={username}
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
        text-white
        font-bold
        text-sm
      "
    >
      {username.substring(0, 2).toUpperCase()}
    </div>
  )}
</div>

        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {username}
          </h2>

          <span className="text-sm text-[var(--text-primary)] opacity-60">
            {statusText}
          </span>
        </div>
      </div>

      <button
        onClick={onNudge}
        style={{
          background: "var(--btn-nudge-bg)",
          borderColor: "var(--btn-nudge-border)",
          color: "var(--btn-nudge-text)",
          borderRadius: "var(--btn-nudge-radius)",
          boxShadow: "var(--btn-nudge-shadow)",
        }}
        className="
          px-4
          py-2
          font-bold
          border
          transition-all
          duration-200
          hover:brightness-110
          active:scale-95
        "
      >
        💥 Chamar Atenção
      </button>
    </header>
  )
}