"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"
import { usePanicButton } from "@/hooks/use-panic-button"

export function PanicButton() {
  const { panicSettings, triggerPanic, isListening } = usePanicButton()
  const [isHovered, setIsHovered] = useState(false)

  const handlePanicClick = () => {
    const confirmed = window.confirm("This will immediately redirect you away from this site. Continue?")
    if (confirmed) {
      triggerPanic()
    }
  }

  return (
    <Card
      className="hover:bg-destructive/10 transition-colors cursor-pointer border-destructive/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-12 h-12 bg-destructive rounded-lg flex items-center justify-center mb-2">
          <AlertTriangle className="h-6 w-6 text-destructive-foreground" />
        </div>
        <CardTitle className="text-destructive">Panic Button</CardTitle>
        <CardDescription className="text-xs">
          {panicSettings.combination.length > 0 ? (
            <div className="space-y-1">
              <div>Key: {panicSettings.key}</div>
              <div>Combo: {panicSettings.combination.join(" + ")}</div>
            </div>
          ) : (
            `Press ${panicSettings.key} or click to redirect`
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <div className="flex items-center justify-center">
            <Badge variant={isListening ? "secondary" : "destructive"} className="text-xs">
              {isListening ? "Active" : "Disabled"}
            </Badge>
          </div>
          <Button onClick={handlePanicClick} variant="destructive" size="sm" className="w-full" disabled={!isListening}>
            {isHovered ? "Click to Activate" : "Emergency Exit"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
