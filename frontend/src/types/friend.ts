export type Friend = {
  id: string          // id da amizade

  userId: string      // id do usuário

  username: string

  email: string

  profilePicture: string | null

  personalMessage: string | null
}