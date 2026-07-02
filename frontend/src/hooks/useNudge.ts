import { useState } from 'react'

export function useNudge() {
  const [isNudging, setIsNudging] =
    useState(false)

  function triggerNudge() {
    setIsNudging(true)

    setTimeout(() => {
      setIsNudging(false)
    }, 500)
  }

  return {
    isNudging,
    triggerNudge,
  }
}