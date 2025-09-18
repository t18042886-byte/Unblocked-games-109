"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Star, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Game } from "@/types/game"

interface GameCardProps {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          <Image
            src={game.thumbnail || "/placeholder.svg"}
            alt={game.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <Link href={`/games/${game.slug}`}>
              <Button
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-secondary hover:bg-secondary/90"
              >
                <Play className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <CardTitle className="text-sm font-semibold line-clamp-1">{game.name}</CardTitle>
          {game.rating && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-current text-yellow-500" />
              <span>{game.rating}</span>
            </div>
          )}
        </div>

        <CardDescription className="text-xs line-clamp-2 mb-3">{game.description}</CardDescription>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {game.category}
          </Badge>

          {game.plays && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="h-3 w-3" />
              <span>{game.plays.toLocaleString()}</span>
            </div>
          )}
        </div>

        <Link href={`/games/${game.slug}`} className="block mt-3">
          <Button className="w-full" size="sm">
            Play Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
