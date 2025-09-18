"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { PanicButton } from "@/components/panic-button"
import { FaviconChanger } from "@/components/favicon-changer"
import { usePanicButton } from "@/hooks/use-panic-button"
import { Gamepad2, Settings, Globe, Shield, Users, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const { enablePanicButton } = usePanicButton()

  useEffect(() => {
    enablePanicButton()
  }, [enablePanicButton])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6 text-balance">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Unblocked Games 109
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Play the latest and greatest games without restrictions. Your ultimate destination for unblocked gaming
            entertainment.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/games">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                <Gamepad2 className="mr-2 h-5 w-5" />
                Browse Games
              </Button>
            </Link>
            <Link href="/proxy">
              <Button size="lg" variant="outline">
                <Globe className="mr-2 h-5 w-5" />
                Web Proxy
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/games">
              <Card className="hover:bg-card/80 transition-colors cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Gamepad2 className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <CardTitle>Games Library</CardTitle>
                  <CardDescription>Browse hundreds of games</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/proxy">
              <Card className="hover:bg-card/80 transition-colors cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Globe className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <CardTitle>Web Proxy</CardTitle>
                  <CardDescription>Access blocked content</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/settings">
              <Card className="hover:bg-card/80 transition-colors cursor-pointer group">
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Settings className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <CardTitle>Settings</CardTitle>
                  <CardDescription>Customize your experience</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <div className="flex flex-col gap-4">
              <PanicButton />
              <FaviconChanger />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Unblocked Games 109?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-muted-foreground">All games are carefully selected and tested for safety</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Latest Games</h3>
              <p className="text-muted-foreground">Constantly updated with the newest and most popular games</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
              <p className="text-muted-foreground">Built by gamers, for gamers with community feedback</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">About Unblocked Games 109</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground mb-6">
              Welcome to Unblocked Games 109, your premier destination for unrestricted gaming entertainment. Our
              platform provides access to hundreds of carefully curated games that can be played anywhere, anytime.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're looking for action-packed adventures, brain-teasing puzzles, or classic arcade games, we
              have something for every type of gamer. Our collection is constantly updated to bring you the latest and
              greatest titles.
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 mt-8">
            <h3 className="text-xl font-semibold mb-4">Meet the Team</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                Tobyhawk13 - Founder & Developer
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                _Hacklet - Lead Developer
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                Dark_Light - Game Curator
              </Badge>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
