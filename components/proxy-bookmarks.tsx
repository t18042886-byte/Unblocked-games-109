"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bookmark, Plus, Trash2, ExternalLink } from "lucide-react"

interface BookmarkItem {
  id: string
  title: string
  url: string
  timestamp: number
}

interface ProxyBookmarksProps {
  onNavigate: (url: string) => void
}

export function ProxyBookmarks({ onNavigate }: ProxyBookmarksProps) {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([])
  const [newTitle, setNewTitle] = useState("")
  const [newUrl, setNewUrl] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("unblocked-proxy-bookmarks")
    if (saved) {
      setBookmarks(JSON.parse(saved))
    }
  }, [])

  const saveBookmarks = (updatedBookmarks: BookmarkItem[]) => {
    setBookmarks(updatedBookmarks)
    localStorage.setItem("unblocked-proxy-bookmarks", JSON.stringify(updatedBookmarks))
  }

  const handleAddBookmark = () => {
    if (!newTitle.trim() || !newUrl.trim()) return

    let url = newUrl.trim()
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url
    }

    const newBookmark: BookmarkItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      url,
      timestamp: Date.now(),
    }

    saveBookmarks([newBookmark, ...bookmarks])
    setNewTitle("")
    setNewUrl("")
    setIsAdding(false)
  }

  const handleDeleteBookmark = (id: string) => {
    saveBookmarks(bookmarks.filter((bookmark) => bookmark.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Bookmark className="h-5 w-5" />
          Bookmarks
        </CardTitle>
        <CardDescription>Save your favorite websites for quick access</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Bookmark */}
        {isAdding ? (
          <div className="space-y-2 p-3 bg-muted/50 rounded-lg">
            <Input placeholder="Bookmark title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            <Input placeholder="Website URL" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleAddBookmark} disabled={!newTitle.trim() || !newUrl.trim()}>
                Save
              </Button>
              <Button size="sm" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="outline" className="w-full bg-transparent" onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Bookmark
          </Button>
        )}

        {/* Bookmarks List */}
        <div className="space-y-2">
          {bookmarks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bookmark className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No bookmarks yet</p>
              <p className="text-xs">Add your favorite sites for quick access</p>
            </div>
          ) : (
            bookmarks.map((bookmark) => (
              <div key={bookmark.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 group">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{bookmark.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{bookmark.url}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" onClick={() => onNavigate(bookmark.url)}>
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteBookmark(bookmark.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {bookmarks.length > 0 && (
          <div className="text-xs text-muted-foreground text-center">
            <Badge variant="outline">{bookmarks.length} bookmarks saved</Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
