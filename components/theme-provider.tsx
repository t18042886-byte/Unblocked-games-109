"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "blue" | "red" | "green" | "dark" | "light" | "admin"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  isAdmin: boolean
  setIsAdmin: (isAdmin: boolean) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("blue")
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("unblocked-theme") as Theme
    const savedAdmin = localStorage.getItem("unblocked-admin") === "true"

    if (savedTheme) setTheme(savedTheme)
    if (savedAdmin) setIsAdmin(savedAdmin)
  }, [])

  useEffect(() => {
    localStorage.setItem("unblocked-theme", theme)
    localStorage.setItem("unblocked-admin", isAdmin.toString())

    // Remove all theme classes
    document.documentElement.classList.remove(
      "theme-blue",
      "theme-red",
      "theme-green",
      "theme-dark",
      "theme-light",
      "theme-admin",
    )

    // Add current theme class
    if (isAdmin && theme === "admin") {
      document.documentElement.classList.add("theme-admin")
    } else {
      document.documentElement.classList.add(`theme-${theme}`)
    }
  }, [theme, isAdmin])

  return <ThemeContext.Provider value={{ theme, setTheme, isAdmin, setIsAdmin }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
