import { motion } from 'framer-motion'

type MessageBubbleProps = {
  content: string

  type?: "TEXT" | "IMAGE" | "FILE"

  attachmentUrl?: string | null

  own?: boolean
  senderName?: string
  senderProfilePicture?: string | null
}

export function MessageBubble({
  content,
  type = "TEXT",
  attachmentUrl,
  own = false,
  senderName = "Contato",
  senderProfilePicture,
}: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`
        flex
        w-full
        ${own ? "justify-end" : "justify-start"}
        mb-3
      `}
    >
      {!own && (
        <div
          className="
            mr-2
            h-10
            w-10
            shrink-0
            overflow-hidden
            rounded-full
          "
        >
          {senderProfilePicture ? (
            <img
              src={`http://localhost:8080${senderProfilePicture}`}
              alt={senderName}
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
                font-bold
              "
            >
              {senderName[0]}
            </div>
          )}
        </div>
      )}

      <div
        className={`
          flex
          flex-col
          max-w-[75%]
          ${own ? "items-end" : "items-start"}
        `}
      >
        <span
          className="
            msn-msg-header
            hidden
            text-xs
            font-bold
            mb-0.5
          "
        >
          {own
            ? "Você diz:"
            : `${senderName} diz:`}
        </span>

        <div
          style={{
            backgroundColor: own
              ? "var(--bubble-bg-own)"
              : "var(--bubble-bg-other)",

            borderColor: own
              ? "var(--bubble-border-own)"
              : "var(--bubble-border-other)",

            color: own
              ? "var(--bubble-text-own)"
              : "var(--bubble-text-other)",

            borderRadius:
              "var(--bubble-radius)",

            padding:
              "var(--bubble-padding)",

            boxShadow: own
              ? "var(--bubble-shadow-own)"
              : "var(--bubble-shadow-other)",
          }}
          className="
            border
            text-sm
            transition-all
            duration-300
          "
        >
          {type === "TEXT" && (
            <span>
              {content}
            </span>
          )}

          {type === "IMAGE" &&
            attachmentUrl && (
              <img
                src={`http://localhost:8080${attachmentUrl}`}
                alt="Imagem enviada"
                className="
                  max-w-[300px]
                  rounded-xl
                  cursor-pointer
                "
                onClick={() =>
                  window.open(
                    `http://localhost:8080${attachmentUrl}`,
                    "_blank"
                  )
                }
              />
            )}

          {type === "FILE" &&
            attachmentUrl && (
              <a
                href={`http://localhost:8080${attachmentUrl}`}
                target="_blank"
                rel="noreferrer"
                className="
                  underline
                  font-bold
                "
              >
                📄 Baixar arquivo
              </a>
            )}
        </div>
      </div>
    </motion.div>
  )
}