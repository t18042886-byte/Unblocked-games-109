"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { GameEmbed } from "@/components/game-embed"
import { GameInfo } from "@/components/game-info"
import { RelatedGames } from "@/components/related-games"
import { usePanicButton } from "@/hooks/use-panic-button"
import { useTheme } from "@/components/theme-provider"
import { gamesData } from "@/data/games"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Maximize, Minimize, RotateCcw } from "lucide-react"
import type { Game } from "@/types/game"

export default function GamePage() {
  const params = useParams()
  const router = useRouter()
  const { enablePanicButton } = usePanicButton()
  const { theme, isAdmin } = useTheme()
  const [game, setGame] = useState<Game | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [gameKey, setGameKey] = useState(0)

  useEffect(() => {
    enablePanicButton()
  }, [enablePanicButton])

  useEffect(() => {
    const foundGame = gamesData.find((g) => g.slug === params.slug)
    setGame(foundGame || null)
  }, [params.slug])

  const handleFullscreen = () => {
    const gameContainer = document.getElementById("game-container")
    if (!gameContainer) return

    if (!isFullscreen) {
      if (gameContainer.requestFullscreen) {
        gameContainer.requestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
    setIsFullscreen(!isFullscreen)
  }

  const handleRestart = () => {
    setGameKey((prev) => prev + 1)
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Game Not Found</h1>
          <p className="text-muted-foreground mb-8">The game you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push("/games")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Button>
        </div>
      </div>
    )
  }

  const relatedGames = gamesData.filter((g) => g.category === game.category && g.id !== game.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="outline" onClick={() => router.push("/games")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Game Area */}
          <div className="lg:col-span-3">
            <div className="mb-4">
              <h1 className="text-3xl font-bold mb-2">{game.name}</h1>
              <p className="text-muted-foreground">{game.description}</p>
            </div>

            {/* Game Controls */}
            <div className="flex gap-2 mb-4">
              <Button variant="outline" size="sm" onClick={handleFullscreen}>
                {isFullscreen ? (
                  <>
                    <Minimize className="mr-2 h-4 w-4" />
                    Exit Fullscreen
                  </>
                ) : (
                  <>
                    <Maximize className="mr-2 h-4 w-4" />
                    Fullscreen
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={handleRestart}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Restart
              </Button>
            </div>

            {/* Game Embed */}
            <div
              id="game-container"
              className={`relative ${
                isAdmin && theme === "admin"
                  ? "bg-gradient-to-br from-green-900/20 to-black border-2 border-green-500/30"
                  : "bg-card border border-border"
              } rounded-lg overflow-hidden`}
            >
              <GameEmbed key={gameKey} game={game} />
            </div>

            {/* Game Instructions */}
            <div className="mt-6 bg-card rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">How to Play</h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-muted-foreground">
                  Use the controls within the game to play. Most games support keyboard and mouse controls. Check the
                  game's help section for specific instructions.
                </p>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">Common Controls:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Arrow Keys or WASD - Movement</li>
                      <li>• Spacebar - Jump/Action</li>
                      <li>• Mouse - Aim/Click</li>
                      <li>• Enter - Start/Pause</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Tips:</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Use fullscreen for better experience</li>
                      <li>• Restart if the game gets stuck</li>
                      <li>• Check game settings for options</li>
                      <li>• Save progress when available</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GameInfo game={game} />
            {relatedGames.length > 0 && (
              <div className="mt-8">
                <RelatedGames games={relatedGames} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
