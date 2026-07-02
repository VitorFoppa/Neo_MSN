import { api } from './axios'

export const authApi = {

  login: async (
    email: string,
    password: string
  ) => {

    const response =
      await api.post(
        '/auth/login',
        {
          email,
          password,
        }
      )

    return response.data
  },

  register: async (
    username: string,
    email: string,
    password: string
  ) => {

    await api.post(
      '/auth/register',
      {
        username,
        email,
        password,
      }
    )
  },

  getMe: async () => {

    const response =
      await api.get('/auth/me')

    return response.data
  },

  updateProfile: async (
    nickname: string,
    personalMessage: string
  ) => {

    await api.put(
      '/users/profile',
      {
        nickname,
        personalMessage,
      }
    )
  },
}