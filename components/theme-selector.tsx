"use client"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const themes = [
  {
    id: "blue",
    name: "Blue Default",
    description: "Classic blue theme with navy accents",
    colors: ["#1e40af", "#1f2937", "#000000"],
    isDefault: true,
  },
  {
    id: "red",
    name: "Red Sleek",
    description: "Modern red theme with sleek design",
    colors: ["#dc2626", "#1f1f1f", "#000000"],
  },
  {
    id: "green",
    name: "Green Hacker",
    description: "Matrix-inspired green hacker theme",
    colors: ["#15803d", "#0a0a0a", "#1a1a1a"],
  },
  {
    id: "dark",
    name: "Dark Modern",
    description: "Pure dark theme for minimal distraction",
    colors: ["#4b5563", "#0f0f0f", "#1a1a1a"],
  },
  {
    id: "light",
    name: "Light Modern",
    description: "Clean light theme for bright environments",
    colors: ["#3b82f6", "#ffffff", "#f9fafb"],
  },
]

export function ThemeSelector() {
  const { theme, setTheme, isAdmin } = useTheme()

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {themes.map((themeOption) => (
          <Card
            key={themeOption.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              theme === themeOption.id ? "ring-2 ring-secondary" : ""
            }`}
            onClick={() => setTheme(themeOption.id as any)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{themeOption.name}</h3>
                    {themeOption.isDefault && <Badge variant="secondary">Default</Badge>}
                    {theme === themeOption.id && <Check className="h-4 w-4 text-secondary" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{themeOption.description}</p>
                </div>
              </div>

              {/* Color Preview */}
              <div className="flex gap-2">
                {themeOption.colors.map((color, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-full border-2 border-border"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Admin Theme Preview */}
      {isAdmin && (
        <Card className="border-2 border-accent/50 bg-gradient-to-r from-accent/10 to-secondary/10">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">Admin Theme</h3>
                  <Badge variant="destructive">Exclusive</Badge>
                  {theme === "admin" && <Check className="h-4 w-4 text-secondary" />}
                </div>
                <p className="text-sm text-muted-foreground">
                  Dark sleek blue and red with hacker graphics - Admin only
                </p>
              </div>
            </div>

            <div className="flex gap-2 mb-3">
              <div className="w-8 h-8 rounded-full border-2 border-border bg-blue-900" />
              <div className="w-8 h-8 rounded-full border-2 border-border bg-red-600" />
              <div className="w-8 h-8 rounded-full border-2 border-border bg-black" />
            </div>

            <Button
              variant={theme === "admin" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("admin")}
              className="w-full"
            >
              {theme === "admin" ? "Currently Active" : "Activate Admin Theme"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
