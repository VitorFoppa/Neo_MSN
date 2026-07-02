import { create } from 'zustand'

type UIStore = {
  isNudging: boolean

  triggerNudge: () => void
}

export const useUIStore =
  create<UIStore>((set) => ({
    isNudging: false,

    triggerNudge: () => {
      set({
        isNudging: true,
      })

      setTimeout(() => {
        set({
          isNudging: false,
        })
      }, 500)
    },
  }))