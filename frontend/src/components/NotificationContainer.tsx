import { AnimatePresence } from "framer-motion"

import { NotificationPopup }
  from "./NotificationPopup"

import {
  useNotificationStore
} from "../store/notificationStore"

export function NotificationContainer() {

  const notifications =
    useNotificationStore(
      (state) => state.notifications
    )

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">

      <AnimatePresence>

        {notifications.map(
          (notification) => (

            <NotificationPopup
              key={notification.id}
              message={
                notification.message
              }
            />

          )
        )}

      </AnimatePresence>

    </div>
  )
}