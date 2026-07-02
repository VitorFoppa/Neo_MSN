import { api } from './axios'

export const messageApi = {

  getByConversation: async (
    conversationId: string
  ) => {

    const response =
      await api.get(
        `/messages/conversation/${conversationId}`
      )

    return response.data
  },

  send: async (
    conversationId: string,
    content: string
  ) => {

    const response =
      await api.post('/messages', {
        conversationId,
        content,
      })

    return response.data
  },

  async uploadImage(
  conversationId: string,
  file: File
) {

  const formData =
    new FormData()

  formData.append(
    "conversationId",
    conversationId
  )

  formData.append(
    "file",
    file
  )

  const response =
    await api.post(
      "/messages/upload-image",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data"
        }
      }
    )

  return response.data
}

}