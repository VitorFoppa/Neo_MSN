import { create } from 'zustand'

type AuthData = {
  token: string
  userId: string
  username: string
  email: string
}

type AuthStore = {
  token: string | null
  userId: string | null
  username: string | null
  email: string | null

  nickname: string | null
  personalMessage: string | null
  profilePicture: string | null

  login: (data: AuthData) => void

  setProfile: (
    nickname: string,
    personalMessage: string
  ) => void

  setProfilePicture: (
    profilePicture: string
  ) => void

  logout: () => void
}

export const useAuthStore =
  create<AuthStore>((set) => ({

    token:
      localStorage.getItem('token'),

    userId:
      localStorage.getItem('userId'),

    username:
      localStorage.getItem('username'),

    email:
      localStorage.getItem('email'),

    nickname:
      localStorage.getItem('nickname'),

    personalMessage:
      localStorage.getItem(
        'personalMessage'
      ),

    profilePicture:
      localStorage.getItem(
        'profilePicture'
      ),

    login: (data) => {

      localStorage.setItem(
        'token',
        data.token
      )

      localStorage.setItem(
        'userId',
        data.userId
      )

      localStorage.setItem(
        'username',
        data.username
      )

      localStorage.setItem(
        'email',
        data.email
      )

      set({
        token: data.token,
        userId: data.userId,
        username: data.username,
        email: data.email,
      })
    },

    setProfile: (
      nickname,
      personalMessage
    ) => {

      localStorage.setItem(
        'nickname',
        nickname
      )

      localStorage.setItem(
        'personalMessage',
        personalMessage
      )

      set({
        nickname,
        personalMessage,
      })
    },

    setProfilePicture: (
      profilePicture
    ) => {

      localStorage.setItem(
        'profilePicture',
        profilePicture
      )

      set({
        profilePicture
      })
    },

    logout: () => {

      localStorage.clear()

      set({
        token: null,
        userId: null,
        username: null,
        email: null,
        nickname: null,
        personalMessage: null,
        profilePicture: null,
      })
    },
  }))