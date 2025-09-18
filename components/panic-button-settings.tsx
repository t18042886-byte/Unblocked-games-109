"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { usePanicButton } from "@/hooks/use-panic-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Keyboard, ExternalLink, Plus, X } from "lucide-react"

export function PanicButtonSettings() {
  const {
    panicSettings,
    updatePanicSettings,
    isListening,
    enablePanicButton,
    disablePanicButton,
    triggerPanic,
    pressedKeys,
  } = usePanicButton()

  const [newKey, setNewKey] = useState(panicSettings.key)
  const [newCombination, setNewCombination] = useState<string[]>(panicSettings.combination)
  const [newRedirectUrl, setNewRedirectUrl] = useState(panicSettings.redirectUrl)
  const [isRecording, setIsRecording] = useState(false)
  const [recordingCombination, setRecordingCombination] = useState(false)

  useEffect(() => {
    setNewKey(panicSettings.key)
    setNewCombination(panicSettings.combination)
    setNewRedirectUrl(panicSettings.redirectUrl)
  }, [panicSettings])

  const handleKeyRecord = (e: React.KeyboardEvent) => {
    if (isRecording) {
      e.preventDefault()
      const key = e.key === " " ? "Space" : e.key
      setNewKey(key)
      setIsRecording(false)
    }
  }

  const handleCombinationRecord = (e: React.KeyboardEvent) => {
    if (recordingCombination) {
      e.preventDefault()
      const key = e.key === " " ? "Space" : e.key
      if (!newCombination.includes(key)) {
        setNewCombination([...newCombination, key])
      }
    }
  }

  const removeCombinationKey = (keyToRemove: string) => {
    setNewCombination(newCombination.filter((key) => key !== keyToRemove))
  }

  const handleSave = () => {
    updatePanicSettings({
      key: newKey,
      combination: newCombination,
      redirectUrl: newRedirectUrl,
    })
  }

  const handleTest = () => {
    const confirmed = window.confirm("This will trigger the panic button with current settings. Are you sure?")
    if (confirmed) {
      triggerPanic()
    }
  }

  const predefinedUrls = [
    { name: "Google Classroom", url: "https://classroom.google.com" },
    { name: "Google Drive", url: "https://drive.google.com" },
    { name: "Gmail", url: "https://gmail.com" },
    { name: "Google Search", url: "https://google.com" },
    { name: "Wikipedia", url: "https://wikipedia.org" },
    { name: "Khan Academy", url: "https://khanacademy.org" },
  ]

  return (
    <div className="space-y-6">
      {/* Panic Button Status */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isListening ? "bg-green-500" : "bg-red-500"}`} />
          <div>
            <p className="font-medium">Panic Button Status</p>
            <p className="text-sm text-muted-foreground">
              {isListening ? "Active and monitoring keystrokes" : "Disabled"}
            </p>
          </div>
        </div>
        <Switch checked={isListening} onCheckedChange={isListening ? disablePanicButton : enablePanicButton} />
      </div>

      {/* Currently Pressed Keys */}
      {isListening && pressedKeys.length > 0 && (
        <div className="p-3 bg-secondary/10 rounded-lg">
          <p className="text-sm font-medium mb-2">Currently Pressed:</p>
          <div className="flex flex-wrap gap-1">
            {pressedKeys.map((key) => (
              <Badge key={key} variant="secondary" className="text-xs">
                {key}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Single Key Configuration */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="panic-key">Single Panic Key</Label>
          <div className="flex gap-2 mt-2">
            <Input
              id="panic-key"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              onKeyDown={handleKeyRecord}
              placeholder="Press a key or type key name"
              className="flex-1"
            />
            <Button
              variant="outline"
              onClick={() => setIsRecording(!isRecording)}
              className={isRecording ? "bg-secondary" : ""}
            >
              <Keyboard className="h-4 w-4 mr-2" />
              {isRecording ? "Recording..." : "Record"}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Current key: <kbd className="px-2 py-1 bg-muted rounded text-xs">{panicSettings.key}</kbd>
          </p>
        </div>

        {/* Key Combination */}
        <div>
          <Label>Key Combination (Optional)</Label>
          <div className="flex gap-2 mt-2">
            <Input
              placeholder="Press keys for combination"
              onKeyDown={handleCombinationRecord}
              className="flex-1"
              readOnly
            />
            <Button
              variant="outline"
              onClick={() => setRecordingCombination(!recordingCombination)}
              className={recordingCombination ? "bg-secondary" : ""}
            >
              <Plus className="h-4 w-4 mr-2" />
              {recordingCombination ? "Recording..." : "Add Keys"}
            </Button>
          </div>

          {newCombination.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {newCombination.map((key, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {key}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-1"
                    onClick={() => removeCombinationKey(key)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          )}

          <p className="text-sm text-muted-foreground mt-1">
            Hold multiple keys together to trigger panic (e.g., Ctrl+Shift+P)
          </p>
        </div>

        {/* Redirect URL */}
        <div>
          <Label htmlFor="redirect-url">Redirect URL</Label>
          <div className="space-y-2 mt-2">
            <Input
              id="redirect-url"
              value={newRedirectUrl}
              onChange={(e) => setNewRedirectUrl(e.target.value)}
              placeholder="https://classroom.google.com"
            />
            <div className="flex flex-wrap gap-1">
              {predefinedUrls.map((site) => (
                <Button
                  key={site.name}
                  variant="outline"
                  size="sm"
                  onClick={() => setNewRedirectUrl(site.url)}
                  className={newRedirectUrl === site.url ? "bg-secondary" : ""}
                >
                  {site.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Options */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Advanced Options</CardTitle>
            <CardDescription className="text-xs">Additional security measures</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="clear-history">Clear Browsing History</Label>
                <p className="text-xs text-muted-foreground">Remove traces of website visits</p>
              </div>
              <Switch
                id="clear-history"
                checked={panicSettings.clearHistory}
                onCheckedChange={(checked) => updatePanicSettings({ clearHistory: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="clear-cookies">Clear Cookies</Label>
                <p className="text-xs text-muted-foreground">Remove stored website data</p>
              </div>
              <Switch
                id="clear-cookies"
                checked={panicSettings.clearCookies}
                onCheckedChange={(checked) => updatePanicSettings({ clearCookies: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="close-tab">Try to Close Tab</Label>
                <p className="text-xs text-muted-foreground">Attempt to close browser tab</p>
              </div>
              <Switch
                id="close-tab"
                checked={panicSettings.closeTab}
                onCheckedChange={(checked) => updatePanicSettings({ closeTab: checked })}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button onClick={handleSave}>Save Settings</Button>
          <Button variant="outline" onClick={handleTest}>
            <ExternalLink className="h-4 w-4 mr-2" />
            Test Panic Button
          </Button>
        </div>
      </div>

      {/* Warning */}
      <Card className="border-destructive/20 bg-destructive/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Important Warning
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <CardDescription className="text-xs">
            The panic button will immediately redirect and potentially clear data based on your settings. Test your
            configuration to ensure it works as expected. This feature is designed for emergency situations only and
            should be used responsibly.
          </CardDescription>
        </CardContent>
      </Card>

      {/* Quick Select Common Keys */}
      <div>
        <Label className="text-sm font-medium">Quick Select Common Keys</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {["Escape", "F1", "F12", "`", "Delete", "Insert", "Home", "End"].map((key) => (
            <Button
              key={key}
              variant="outline"
              size="sm"
              onClick={() => setNewKey(key)}
              className={newKey === key ? "bg-secondary" : ""}
            >
              {key}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
