export type UserStatus =
  | "ONLINE"
  | "AWAY"
  | "BUSY"
  | "INVISIBLE"

export type StatusEvent = {
  userId: string
  status: UserStatus
}