"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Users, Calendar, Share2, Heart } from "lucide-react"
import { useState } from "react"
import type { Game } from "@/types/game"

interface GameInfoProps {
  game: Game
}

export function GameInfo({ game }: GameInfoProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [isShared, setIsShared] = useState(false)

  const handleFavorite = () => {
    setIsFavorited(!isFavorited)
    // In a real app, this would save to localStorage or backend
    const favorites = JSON.parse(localStorage.getItem("unblocked-favorites") || "[]")
    if (isFavorited) {
      const updated = favorites.filter((id: string) => id !== game.id)
      localStorage.setItem("unblocked-favorites", JSON.stringify(updated))
    } else {
      favorites.push(game.id)
      localStorage.setItem("unblocked-favorites", JSON.stringify(favorites))
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: game.name,
          text: game.description,
          url: window.location.href,
        })
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href)
        setIsShared(true)
        setTimeout(() => setIsShared(false), 2000)
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href)
      setIsShared(true)
      setTimeout(() => setIsShared(false), 2000)
    }
  }

  return (
    <div className="space-y-6">
      {/* Game Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Game Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Category</span>
            <Badge variant="secondary">{game.category.charAt(0).toUpperCase() + game.category.slice(1)}</Badge>
          </div>

          {game.rating && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Rating</span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-current text-yellow-500" />
                <span className="text-sm font-medium">{game.rating}</span>
              </div>
            </div>
          )}

          {game.plays && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Plays</span>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{game.plays.toLocaleString()}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Added</span>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Recently</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Game Tags */}
      {game.tags && game.tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant={isFavorited ? "default" : "outline"} className="w-full" onClick={handleFavorite}>
            <Heart className={`mr-2 h-4 w-4 ${isFavorited ? "fill-current" : ""}`} />
            {isFavorited ? "Favorited" : "Add to Favorites"}
          </Button>

          <Button variant="outline" className="w-full bg-transparent" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" />
            {isShared ? "Link Copied!" : "Share Game"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
