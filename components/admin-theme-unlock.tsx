"use client"

import { useState } from "react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Crown, Lock, Unlock, Eye, EyeOff } from "lucide-react"

export function AdminThemeUnlock() {
  const { isAdmin, setIsAdmin, theme, setTheme } = useTheme()
  const [adminCode, setAdminCode] = useState("")
  const [showCode, setShowCode] = useState(false)
  const [error, setError] = useState("")

  const handleUnlock = () => {
    if (adminCode === "hawk7447") {
      setIsAdmin(true)
      setTheme("admin")
      setError("")
      setAdminCode("")
    } else {
      setError("Invalid admin code. Please try again.")
      setTimeout(() => setError(""), 3000)
    }
  }

  const handleRevoke = () => {
    setIsAdmin(false)
    if (theme === "admin") {
      setTheme("blue")
    }
  }

  if (isAdmin) {
    return (
      <div className="space-y-4">
        <Card className="border-2 border-accent bg-gradient-to-r from-accent/10 to-secondary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Crown className="h-5 w-5" />
              Admin Access Granted
            </CardTitle>
            <CardDescription>You have unlocked exclusive admin features and theme</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="destructive">Admin Status</Badge>
              <Badge variant="secondary">Special Theme Available</Badge>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium">Admin Features:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Exclusive dark sleek blue and red theme</li>
                <li>• Hacker-style graphics and animations</li>
                <li>• Green hacker-themed game backgrounds</li>
                <li>• Special admin-only visual effects</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <Button
                variant={theme === "admin" ? "default" : "outline"}
                onClick={() => setTheme("admin")}
                className="flex-1"
              >
                <Crown className="h-4 w-4 mr-2" />
                {theme === "admin" ? "Admin Theme Active" : "Activate Admin Theme"}
              </Button>
              <Button variant="destructive" onClick={handleRevoke}>
                Revoke Access
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Admin Theme Locked
          </CardTitle>
          <CardDescription>Enter the admin code to unlock exclusive features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-code">Admin Code</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  id="admin-code"
                  type={showCode ? "text" : "password"}
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  placeholder="Enter admin code..."
                  onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowCode(!showCode)}
                >
                  {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <Button onClick={handleUnlock} disabled={!adminCode}>
                <Unlock className="h-4 w-4 mr-2" />
                Unlock
              </Button>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">What you'll unlock:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Exclusive admin theme with blue and red colors</li>
              <li>• Hacker-style visual effects and graphics</li>
              <li>• Special game embed backgrounds</li>
              <li>• Admin-only customization options</li>
            </ul>
          </div>

          <p className="text-xs text-muted-foreground">
            Hint: The admin code is related to one of the website owners mentioned on the homepage.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
