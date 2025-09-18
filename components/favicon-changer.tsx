"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImageIcon } from "lucide-react"

const faviconOptions = [
  { value: "game", label: "Game Controller", emoji: "🎮" },
  { value: "book", label: "Book", emoji: "📚" },
  { value: "calculator", label: "Calculator", emoji: "🧮" },
  { value: "globe", label: "Globe", emoji: "🌐" },
  { value: "default", label: "Default", emoji: "🎯" },
]

export function FaviconChanger() {
  const [selectedFavicon, setSelectedFavicon] = useState("default")

  useEffect(() => {
    const saved = localStorage.getItem("unblocked-favicon") || "default"
    setSelectedFavicon(saved)
    updateFavicon(saved)
  }, [])

  const updateFavicon = (type: string) => {
    const option = faviconOptions.find((opt) => opt.value === type)
    if (option && typeof window !== "undefined") {
      // Create a canvas to generate favicon
      const canvas = document.createElement("canvas")
      canvas.width = 32
      canvas.height = 32
      const ctx = canvas.getContext("2d")

      if (ctx) {
        ctx.font = "24px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(option.emoji, 16, 16)

        const dataURL = canvas.toDataURL()

        // Update favicon
        let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement
        if (!link) {
          link = document.createElement("link")
          link.rel = "icon"
          document.head.appendChild(link)
        }
        link.href = dataURL
      }
    }
  }

  const handleFaviconChange = (value: string) => {
    setSelectedFavicon(value)
    localStorage.setItem("unblocked-favicon", value)
    updateFavicon(value)
  }

  return (
    <Card className="hover:bg-card/80 transition-colors">
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-2">
          <ImageIcon className="h-6 w-6 text-secondary-foreground" />
        </div>
        <CardTitle className="text-sm">Favicon</CardTitle>
        <CardDescription className="text-xs">Change site icon</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <Select value={selectedFavicon} onValueChange={handleFaviconChange}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {faviconOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <span className="flex items-center gap-2">
                  <span>{option.emoji}</span>
                  <span>{option.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  )
}
