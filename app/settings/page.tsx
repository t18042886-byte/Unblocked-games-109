"use client"

import { useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { ThemeSelector } from "@/components/theme-selector"
import { PanicButtonSettings } from "@/components/panic-button-settings"
import { GeneralSettings } from "@/components/general-settings"
import { AdminThemeUnlock } from "@/components/admin-theme-unlock"
import { usePanicButton } from "@/hooks/use-panic-button"
import { useTheme } from "@/components/theme-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Palette, Shield, User, Crown } from "lucide-react"

export default function SettingsPage() {
  const { enablePanicButton } = usePanicButton()
  const { isAdmin } = useTheme()

  useEffect(() => {
    enablePanicButton()
  }, [enablePanicButton])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
              <Settings className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h1 className="text-4xl font-bold">Settings</h1>
          </div>
          <p className="text-muted-foreground text-lg">Customize your Unblocked Games 109 experience</p>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="appearance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appearance" className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Security</span>
            </TabsTrigger>
            <TabsTrigger value="general" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">General</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Crown className="h-4 w-4" />
              <span className="hidden sm:inline">Admin</span>
            </TabsTrigger>
          </TabsList>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Theme Selection
                </CardTitle>
                <CardDescription>Choose your preferred color scheme and visual style</CardDescription>
              </CardHeader>
              <CardContent>
                <ThemeSelector />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Panic Button Configuration
                </CardTitle>
                <CardDescription>Configure your emergency exit settings for quick access</CardDescription>
              </CardHeader>
              <CardContent>
                <PanicButtonSettings />
              </CardContent>
            </Card>
          </TabsContent>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  General Preferences
                </CardTitle>
                <CardDescription>Customize your general browsing and gaming preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <GeneralSettings />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Settings */}
          <TabsContent value="admin" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5" />
                  Admin Access
                </CardTitle>
                <CardDescription>
                  {isAdmin
                    ? "You have admin access with special theme and features"
                    : "Enter the admin code to unlock special features"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AdminThemeUnlock />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
