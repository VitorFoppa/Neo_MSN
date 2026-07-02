import { api } from './axios'

export const conversationApi = {

  getAll: async () => {
    const response =
      await api.get('/conversations')

    return response.data
  },

  createGroup: async (
    name: string,
    participantIds: string[]
  ) => {

    const response =
      await api.post(
        '/conversations/group',
        {
          name,
          participantIds,
        }
      )

    return response.data
  },
}