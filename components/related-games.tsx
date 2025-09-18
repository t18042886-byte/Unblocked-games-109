"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Game } from "@/types/game"

interface RelatedGamesProps {
  games: Game[]
}

export function RelatedGames({ games }: RelatedGamesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Related Games</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {games.map((game) => (
          <div key={game.id} className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="relative w-16 h-12 flex-shrink-0 overflow-hidden rounded">
              <Image src={game.thumbnail || "/placeholder.svg"} alt={game.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm line-clamp-1">{game.name}</h4>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{game.description}</p>
              <Link href={`/games/${game.slug}`}>
                <Button size="sm" variant="outline" className="mt-2 h-7 text-xs bg-transparent">
                  <Play className="mr-1 h-3 w-3" />
                  Play
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
