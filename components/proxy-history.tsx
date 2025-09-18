"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { History, ExternalLink, Trash2, Clock } from "lucide-react"

interface HistoryItem {
  url: string
  title: string
  timestamp: number
}

interface ProxyHistoryProps {
  onNavigate: (url: string) => void
}

export function ProxyHistory({ onNavigate }: ProxyHistoryProps) {
  const [history, setHistory] = useState<HistoryItem[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("unblocked-proxy-history")
    if (saved) {
      setHistory(JSON.parse(saved))
    }
  }, [])

  const handleClearHistory = () => {
    setHistory([])
    localStorage.removeItem("unblocked-proxy-history")
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <History className="h-5 w-5" />
          History
        </CardTitle>
        <CardDescription>Recently visited websites through the proxy</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {history.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleClearHistory} className="w-full bg-transparent">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear History
          </Button>
        )}

        <div className="space-y-2">
          {history.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <History className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No history yet</p>
              <p className="text-xs">Your browsing history will appear here</p>
            </div>
          ) : (
            history.slice(0, 20).map((item, index) => (
              <div key={index} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 group">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.title}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formatTime(item.timestamp)}</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onNavigate(item.url)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            ))
          )}
        </div>

        {history.length > 20 && (
          <div className="text-xs text-muted-foreground text-center">
            <Badge variant="outline">Showing 20 of {history.length} items</Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
