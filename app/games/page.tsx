"use client"

import { useState, useEffect, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { GameCard } from "@/components/game-card"
import { GameSearch } from "@/components/game-search"
import { GameFilters } from "@/components/game-filters"
import { usePanicButton } from "@/hooks/use-panic-button"
import { gamesData } from "@/data/games"
import { Gamepad2 } from "lucide-react"

export default function GamesPage() {
  const { enablePanicButton } = usePanicButton()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  useEffect(() => {
    enablePanicButton()
  }, [enablePanicButton])

  const filteredAndSortedGames = useMemo(() => {
    const filtered = gamesData.filter((game) => {
      const matchesSearch =
        game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "all" || game.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort games
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "category":
          return a.category.localeCompare(b.category)
        case "popular":
          return (b.plays || 0) - (a.plays || 0)
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, sortBy])

  const categories = useMemo(() => {
    const cats = Array.from(new Set(gamesData.map((game) => game.category)))
    return cats.sort()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
              <Gamepad2 className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">Games Library</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Discover and play from our collection of {gamesData.length} unblocked games
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <GameSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <GameFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedGames.length} of {gamesData.length} games
            {searchQuery && ` for "${searchQuery}"`}
            {selectedCategory !== "all" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredAndSortedGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>

        {/* No Results */}
        {filteredAndSortedGames.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Gamepad2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No games found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
