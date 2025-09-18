"use client"

import { useEffect, useState } from "react"

interface PanicSettings {
  key: string
  combination: string[]
  redirectUrl: string
  clearHistory: boolean
  clearCookies: boolean
  closeTab: boolean
}

export function usePanicButton() {
  const [panicSettings, setPanicSettings] = useState<PanicSettings>({
    key: "Escape",
    combination: [],
    redirectUrl: "https://classroom.google.com",
    clearHistory: true,
    clearCookies: false,
    closeTab: false,
  })
  const [isListening, setIsListening] = useState(false)
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set())

  useEffect(() => {
    const saved = localStorage.getItem("unblocked-panic-settings")
    if (saved) {
      try {
        const settings = JSON.parse(saved)
        setPanicSettings({ ...panicSettings, ...settings })
      } catch (error) {
        console.error("Failed to parse panic settings:", error)
      }
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const newPressedKeys = new Set(pressedKeys)
      newPressedKeys.add(event.key)
      newPressedKeys.add(event.code)
      setPressedKeys(newPressedKeys)

      // Check for single key panic
      if (event.key === panicSettings.key || event.code === panicSettings.key) {
        triggerPanic()
        return
      }

      // Check for key combination panic
      if (panicSettings.combination.length > 0) {
        const hasAllKeys = panicSettings.combination.every(
          (key) =>
            newPressedKeys.has(key) || newPressedKeys.has(key.toLowerCase()) || newPressedKeys.has(key.toUpperCase()),
        )

        if (hasAllKeys) {
          triggerPanic()
          return
        }
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      const newPressedKeys = new Set(pressedKeys)
      newPressedKeys.delete(event.key)
      newPressedKeys.delete(event.code)
      setPressedKeys(newPressedKeys)
    }

    const handleVisibilityChange = () => {
      // Clear pressed keys when tab becomes hidden/visible
      setPressedKeys(new Set())
    }

    if (isListening) {
      window.addEventListener("keydown", handleKeyDown)
      window.addEventListener("keyup", handleKeyUp)
      document.addEventListener("visibilitychange", handleVisibilityChange)

      return () => {
        window.removeEventListener("keydown", handleKeyDown)
        window.removeEventListener("keyup", handleKeyUp)
        document.removeEventListener("visibilitychange", handleVisibilityChange)
      }
    }
  }, [panicSettings, isListening, pressedKeys])

  const triggerPanic = async () => {
    try {
      // Clear browsing history if enabled
      if (panicSettings.clearHistory && typeof window !== "undefined") {
        // Clear session history
        window.history.replaceState({}, "", panicSettings.redirectUrl)

        // Clear localStorage data
        Object.keys(localStorage).forEach((key) => {
          if (key.startsWith("unblocked-")) {
            localStorage.removeItem(key)
          }
        })
      }

      // Clear cookies if enabled
      if (panicSettings.clearCookies) {
        // Clear all cookies for this domain
        document.cookie.split(";").forEach((cookie) => {
          const eqPos = cookie.indexOf("=")
          const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
        })
      }

      // Close tab if enabled and possible
      if (panicSettings.closeTab) {
        try {
          window.close()
        } catch (error) {
          // If can't close tab, redirect instead
          window.location.href = panicSettings.redirectUrl
        }
      } else {
        // Redirect to safe URL
        window.location.href = panicSettings.redirectUrl
      }
    } catch (error) {
      console.error("Panic button error:", error)
      // Fallback redirect
      window.location.href = "https://classroom.google.com"
    }
  }

  const updatePanicSettings = (newSettings: Partial<PanicSettings>) => {
    const updated = { ...panicSettings, ...newSettings }
    setPanicSettings(updated)
    localStorage.setItem("unblocked-panic-settings", JSON.stringify(updated))
  }

  const enablePanicButton = () => setIsListening(true)
  const disablePanicButton = () => setIsListening(false)

  // Legacy support
  const panicKey = panicSettings.key
  const updatePanicKey = (newKey: string) => {
    updatePanicSettings({ key: newKey })
  }

  return {
    panicKey,
    updatePanicKey,
    panicSettings,
    updatePanicSettings,
    enablePanicButton,
    disablePanicButton,
    isListening,
    triggerPanic,
    pressedKeys: Array.from(pressedKeys),
  }
}
