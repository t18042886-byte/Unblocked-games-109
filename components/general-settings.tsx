"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Download, Upload } from "lucide-react"

export function GeneralSettings() {
  const [autoSaveProgress, setAutoSaveProgress] = useState(true)
  const [showGameTips, setShowGameTips] = useState(true)
  const [defaultGameView, setDefaultGameView] = useState("grid")
  const [enableSounds, setEnableSounds] = useState(false)
  const [gameQuality, setGameQuality] = useState("high")

  useEffect(() => {
    // Load settings from localStorage
    const settings = {
      autoSaveProgress: localStorage.getItem("unblocked-auto-save") !== "false",
      showGameTips: localStorage.getItem("unblocked-show-tips") !== "false",
      defaultGameView: localStorage.getItem("unblocked-default-view") || "grid",
      enableSounds: localStorage.getItem("unblocked-sounds") === "true",
      gameQuality: localStorage.getItem("unblocked-quality") || "high",
    }

    setAutoSaveProgress(settings.autoSaveProgress)
    setShowGameTips(settings.showGameTips)
    setDefaultGameView(settings.defaultGameView)
    setEnableSounds(settings.enableSounds)
    setGameQuality(settings.gameQuality)
  }, [])

  const handleSettingChange = (key: string, value: any) => {
    localStorage.setItem(`unblocked-${key}`, value.toString())
  }

  const handleClearData = () => {
    const confirmed = window.confirm(
      "This will clear all your saved data including favorites, progress, and settings. Are you sure?",
    )
    if (confirmed) {
      // Clear all unblocked games data
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("unblocked-")) {
          localStorage.removeItem(key)
        }
      })
      window.location.reload()
    }
  }

  const handleExportData = () => {
    const data: Record<string, string> = {}
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("unblocked-")) {
        data[key] = localStorage.getItem(key) || ""
      }
    })

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "unblocked-games-settings.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        Object.entries(data).forEach(([key, value]) => {
          if (key.startsWith("unblocked-")) {
            localStorage.setItem(key, value as string)
          }
        })
        window.location.reload()
      } catch (error) {
        alert("Invalid settings file")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      {/* Game Preferences */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Game Preferences</h3>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="auto-save">Auto-save Progress</Label>
            <p className="text-sm text-muted-foreground">Automatically save your game progress</p>
          </div>
          <Switch
            id="auto-save"
            checked={autoSaveProgress}
            onCheckedChange={(checked) => {
              setAutoSaveProgress(checked)
              handleSettingChange("auto-save", checked)
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="game-tips">Show Game Tips</Label>
            <p className="text-sm text-muted-foreground">Display helpful tips and controls</p>
          </div>
          <Switch
            id="game-tips"
            checked={showGameTips}
            onCheckedChange={(checked) => {
              setShowGameTips(checked)
              handleSettingChange("show-tips", checked)
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="sounds">Enable Sounds</Label>
            <p className="text-sm text-muted-foreground">Play UI sounds and notifications</p>
          </div>
          <Switch
            id="sounds"
            checked={enableSounds}
            onCheckedChange={(checked) => {
              setEnableSounds(checked)
              handleSettingChange("sounds", checked)
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label>Default Game View</Label>
            <p className="text-sm text-muted-foreground">How games are displayed in the catalog</p>
          </div>
          <Select
            value={defaultGameView}
            onValueChange={(value) => {
              setDefaultGameView(value)
              handleSettingChange("default-view", value)
            }}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="grid">Grid</SelectItem>
              <SelectItem value="list">List</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label>Game Quality</Label>
            <p className="text-sm text-muted-foreground">Default quality for embedded games</p>
          </div>
          <Select
            value={gameQuality}
            onValueChange={(value) => {
              setGameQuality(value)
              handleSettingChange("quality", value)
            }}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Data Management */}
      <Card className="border-destructive/20">
        <CardHeader>
          <CardTitle className="text-lg">Data Management</CardTitle>
          <CardDescription>Manage your saved data, settings, and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleExportData}>
              <Download className="h-4 w-4 mr-2" />
              Export Settings
            </Button>

            <Button variant="outline" onClick={() => document.getElementById("import-file")?.click()}>
              <Upload className="h-4 w-4 mr-2" />
              Import Settings
            </Button>
            <input id="import-file" type="file" accept=".json" onChange={handleImportData} className="hidden" />

            <Button variant="destructive" onClick={handleClearData}>
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Export your settings to backup your preferences. Import to restore from a backup. Clear all data will reset
            everything to defaults.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
