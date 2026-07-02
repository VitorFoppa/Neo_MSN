import { api } from "./axios"

export const userApi = {

  async uploadProfilePicture(
    file: File
  ) {

    const formData =
      new FormData()

    formData.append(
      "file",
      file
    )

    const response =
      await api.post(
        "/users/profile-picture",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      )

    return response.data
  },

  async searchUsers(
    query: string
  ) {
    const response =
      await api.get(
        `/users/search?q=${query}`
      )

    return response.data
  }
}