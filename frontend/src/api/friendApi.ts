import { api } from "./axios"

export const friendApi = {
  sendRequest: async (email: string) => {
    await api.post("/friends/request", {
      email,
    })
  },

  getRequests: async () => {
    const response =
      await api.get("/friends/requests")

    return response.data
  },

  accept: async (id: string) => {
    await api.post(
      `/friends/accept/${id}`
    )
  },

  reject: async (id: string) => {
    await api.post(
      `/friends/reject/${id}`
    )
  },

  getFriends: async () => {
    const response =
      await api.get("/friends")

    return response.data
  },

  getOnlineFriends: async (): Promise<string[]> => {
  const response = await api.get(
    "/friends/online"
  )

  return response.data
},

getStatuses: async () => {

  const response =
    await api.get(
      "/status"
    )

  return response.data
},
}