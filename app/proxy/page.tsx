"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ProxyBrowser } from "@/components/proxy-browser"
import { ProxyBookmarks } from "@/components/proxy-bookmarks"
import { ProxyHistory } from "@/components/proxy-history"
import { usePanicButton } from "@/hooks/use-panic-button"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Globe, Shield, History, Bookmark, ExternalLink, AlertTriangle } from "lucide-react"

export default function ProxyPage() {
  const { enablePanicButton } = usePanicButton()
  const { theme, isAdmin } = useTheme()
  const [currentUrl, setCurrentUrl] = useState("")
  const [inputUrl, setInputUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    enablePanicButton()
  }, [enablePanicButton])

  const handleNavigate = () => {
    if (!inputUrl.trim()) return

    let url = inputUrl.trim()
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url
    }

    setCurrentUrl(url)
    setIsLoading(true)

    // Add to history
    const history = JSON.parse(localStorage.getItem("unblocked-proxy-history") || "[]")
    const newEntry = {
      url,
      title: new URL(url).hostname,
      timestamp: Date.now(),
    }
    history.unshift(newEntry)
    localStorage.setItem("unblocked-proxy-history", JSON.stringify(history.slice(0, 50)))
  }

  const popularSites = [
    { name: "YouTube", url: "https://youtube.com", icon: "🎥" },
    { name: "Discord", url: "https://discord.com", icon: "💬" },
    { name: "Reddit", url: "https://reddit.com", icon: "📱" },
    { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
    { name: "Instagram", url: "https://instagram.com", icon: "📸" },
    { name: "TikTok", url: "https://tiktok.com", icon: "🎵" },
    { name: "Twitch", url: "https://twitch.tv", icon: "🎮" },
    { name: "Netflix", url: "https://netflix.com", icon: "🎬" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
              <Globe className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">Web Proxy</h1>
          </div>
          <p className="text-muted-foreground text-lg">Access blocked websites and content safely</p>
        </div>

        {/* Warning Notice */}
        <Card className="border-destructive/20 bg-destructive/5 mb-8">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-4 w-4" />
              Important Notice
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <CardDescription className="text-sm">
              This proxy service is for educational purposes only. Please use responsibly and follow your institution's
              internet usage policies. Some sites may not work properly through the proxy.
            </CardDescription>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Proxy Area */}
          <div className="lg:col-span-3">
            {/* URL Input */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Navigate to Website
                </CardTitle>
                <CardDescription>Enter a URL to access through the proxy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    type="url"
                    placeholder="Enter website URL (e.g., youtube.com)"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleNavigate()}
                    className="flex-1"
                  />
                  <Button onClick={handleNavigate} disabled={!inputUrl.trim()}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Go
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Proxy Browser */}
            <div
              className={`${
                isAdmin && theme === "admin"
                  ? "bg-gradient-to-br from-green-900/20 to-black border-2 border-green-500/30"
                  : "bg-card border border-border"
              } rounded-lg overflow-hidden`}
            >
              <ProxyBrowser url={currentUrl} isLoading={isLoading} onLoadComplete={() => setIsLoading(false)} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Tabs defaultValue="popular" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="bookmarks">
                  <Bookmark className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="history">
                  <History className="h-4 w-4" />
                </TabsTrigger>
              </TabsList>

              {/* Popular Sites */}
              <TabsContent value="popular">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Popular Sites</CardTitle>
                    <CardDescription>Quick access to commonly visited websites</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {popularSites.map((site) => (
                      <Button
                        key={site.name}
                        variant="outline"
                        className="w-full justify-start bg-transparent"
                        onClick={() => {
                          setInputUrl(site.url)
                          setCurrentUrl(site.url)
                          setIsLoading(true)
                        }}
                      >
                        <span className="mr-2">{site.icon}</span>
                        {site.name}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Bookmarks */}
              <TabsContent value="bookmarks">
                <ProxyBookmarks onNavigate={(url) => setCurrentUrl(url)} />
              </TabsContent>

              {/* History */}
              <TabsContent value="history">
                <ProxyHistory onNavigate={(url) => setCurrentUrl(url)} />
              </TabsContent>
            </Tabs>

            {/* Proxy Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Proxy Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Connection</span>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    Secure
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Encryption</span>
                  <Badge variant="secondary">SSL/TLS</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Location</span>
                  <Badge variant="outline">Protected</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
