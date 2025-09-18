"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RefreshCw, ArrowLeft, ArrowRight, Home, ExternalLink } from "lucide-react"

interface ProxyBrowserProps {
  url: string
  isLoading: boolean
  onLoadComplete: () => void
}

export function ProxyBrowser({ url, isLoading, onLoadComplete }: ProxyBrowserProps) {
  const [iframeKey, setIframeKey] = useState(0)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)

  useEffect(() => {
    if (url) {
      setIframeKey((prev) => prev + 1)
      // Simulate loading completion
      const timer = setTimeout(() => {
        onLoadComplete()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [url, onLoadComplete])

  const handleRefresh = () => {
    setIframeKey((prev) => prev + 1)
  }

  const handleOpenInNewTab = () => {
    if (url) {
      window.open(url, "_blank")
    }
  }

  if (!url) {
    return (
      <Card className="h-96">
        <CardContent className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Ready to Browse</h3>
            <p className="text-muted-foreground">Enter a URL above to start browsing through the proxy</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Browser Controls */}
      <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-t-lg">
        <Button variant="outline" size="sm" disabled={!canGoBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" disabled={!canGoForward}>
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleRefresh}>
          <RefreshCw className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Home className="h-4 w-4" />
        </Button>
        <div className="flex-1 px-3 py-1 bg-background rounded text-sm text-muted-foreground truncate">{url}</div>
        <Button variant="outline" size="sm" onClick={handleOpenInNewTab}>
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>

      {/* Browser Content */}
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10 rounded-lg">
            <div className="text-center">
              <div className="animate-spin w-8 h-8 border-4 border-secondary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading website...</p>
            </div>
          </div>
        )}

        {/* Proxy Frame */}
        <div className="bg-background rounded-lg overflow-hidden border">
          <div className="h-96 flex items-center justify-center bg-muted/20">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Proxy Browser</h3>
              <p className="text-muted-foreground mb-4">
                This is a demonstration of the proxy interface.
                <br />
                In a real implementation, this would show the proxied website.
              </p>
              <div className="text-sm text-muted-foreground bg-muted/50 rounded p-3 max-w-md mx-auto">
                <p className="font-medium mb-1">Current URL:</p>
                <p className="break-all">{url}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proxy Info */}
      <div className="text-xs text-muted-foreground bg-muted/30 rounded p-3">
        <p>
          <strong>Note:</strong> This is a demonstration proxy interface. In a real implementation, this would use a
          backend proxy service to fetch and display the requested website content while masking your IP address and
          bypassing network restrictions.
        </p>
      </div>
    </div>
  )
}
