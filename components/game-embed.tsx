"use client"

import { useState } from "react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Play, AlertCircle } from "lucide-react"
import type { Game } from "@/types/game"

interface GameEmbedProps {
  game: Game
}

export function GameEmbed({ game }: GameEmbedProps) {
  const { theme, isAdmin } = useTheme()
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [showGame, setShowGame] = useState(false)

  const gameWidth = game.width || 800
  const gameHeight = game.height || 600

  const handleLoadGame = () => {
    setShowGame(true)
    setIsLoaded(true)
  }

  const handleIframeLoad = () => {
    setIsLoaded(true)
    setHasError(false)
  }

  const handleIframeError = () => {
    setHasError(true)
    setIsLoaded(true)
  }

  // Apply admin theme background for game area
  const getGameBackground = () => {
    if (isAdmin && theme === "admin") {
      return "bg-gradient-to-br from-green-900/10 to-black/50"
    }
    return "bg-black"
  }

  if (!showGame) {
    return (
      <div
        className={`flex items-center justify-center ${getGameBackground()}`}
        style={{ aspectRatio: `${gameWidth}/${gameHeight}`, minHeight: "400px" }}
      >
        <div className="text-center">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="h-10 w-10 text-secondary-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Ready to Play?</h3>
          <p className="text-muted-foreground mb-6">Click the button below to load {game.name}</p>
          <Button onClick={handleLoadGame} size="lg">
            <Play className="mr-2 h-5 w-5" />
            Load Game
          </Button>
        </div>
      </div>
    )
  }

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center ${getGameBackground()}`}
        style={{ aspectRatio: `${gameWidth}/${gameHeight}`, minHeight: "400px" }}
      >
        <div className="text-center">
          <div className="w-20 h-20 bg-destructive rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-10 w-10 text-destructive-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Game Unavailable</h3>
          <p className="text-muted-foreground mb-6">
            This game is currently unavailable. Please try again later or choose another game.
          </p>
          <Button variant="outline" onClick={() => setShowGame(false)}>
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${getGameBackground()}`}>
      {!isLoaded && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-background/80"
          style={{ aspectRatio: `${gameWidth}/${gameHeight}`, minHeight: "400px" }}
        >
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-secondary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading {game.name}...</p>
          </div>
        </div>
      )}

      <iframe
        src={game.embedUrl}
        width="100%"
        height="100%"
        style={{
          aspectRatio: `${gameWidth}/${gameHeight}`,
          minHeight: "400px",
          border: "none",
        }}
        allowFullScreen
        onLoad={handleIframeLoad}
        onError={handleIframeError}
        title={game.name}
        className="rounded-lg"
      />
    </div>
  )
}
