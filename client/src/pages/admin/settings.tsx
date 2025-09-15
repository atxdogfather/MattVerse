import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Shield, Database, Server, Palette } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import { ThemeToggle } from "@/components/theme-toggle"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  profileImageUrl?: string | null
}

export default function Settings() {
  // Fetch current user info
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ['/api/auth/user'],
  })

  const systemInfo = {
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    authEnabled: !!(typeof window !== 'undefined' && window.location.hostname.includes('replit')),
    lastBackup: "Never (In-memory storage)",
    uptime: "Session-based"
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-1/3"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2" data-testid="page-title">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, system settings, and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              User Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {user ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    value={user.email} 
                    disabled 
                    className="bg-muted"
                    data-testid="input-email"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email cannot be changed
                  </p>
                </div>
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input 
                    id="name" 
                    value={`${user.firstName} ${user.lastName}`} 
                    disabled 
                    className="bg-muted"
                    data-testid="input-name"
                  />
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Shield className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                <h3 className="font-semibold mb-1">Authentication Required</h3>
                <p className="text-sm text-muted-foreground">
                  Please log in to view and manage your profile settings.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Admin Access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Admin Access
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Admin Panel Access</h4>
                <p className="text-sm text-muted-foreground">
                  Access to content management and job tracking
                </p>
              </div>
              <Badge variant={user?.email === 'mattdpeterson@gmail.com' ? 'default' : 'secondary'}>
                {user?.email === 'mattdpeterson@gmail.com' ? 'Granted' : 'Restricted'}
              </Badge>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Content Management</span>
                <Badge variant={user ? 'default' : 'secondary'}>
                  {user ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Job Tracker</span>
                <Badge variant={user ? 'default' : 'secondary'}>
                  {user ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">System Settings</span>
                <Badge variant={user ? 'default' : 'secondary'}>
                  {user ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Theme</h4>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred color scheme
                </p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Version</Label>
                  <p className="text-sm text-muted-foreground">{systemInfo.version}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Environment</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant={systemInfo.environment === 'production' ? 'default' : 'secondary'}>
                      {systemInfo.environment}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Authentication</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant={systemInfo.authEnabled ? 'default' : 'secondary'}>
                      {systemInfo.authEnabled ? 'Replit Auth' : 'Development Mode'}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Storage</Label>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span className="text-sm text-muted-foreground">In-memory</span>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">Last Backup</Label>
                  <p className="text-sm text-muted-foreground">{systemInfo.lastBackup}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Session</Label>
                  <p className="text-sm text-muted-foreground">{systemInfo.uptime}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Innovation Lab Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Innovation Lab
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-1">AgencyKPI</h4>
                <p className="text-sm text-muted-foreground">InsurTech platform projects</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Tags: agencykpi, insurtech
                </p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-1">AI Experimentations</h4>
                <p className="text-sm text-muted-foreground">Machine learning research</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Tags: ai, machine learning, nlp
                </p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-1">Technology Strategy</h4>
                <p className="text-sm text-muted-foreground">Strategic frameworks</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Tags: strategy, framework
                </p>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded">
              <strong>Note:</strong> Content categorization is based on tags. Use the suggested tags in Content Manager 
              to ensure proper categorization in the Innovation Lab.
            </div>
          </CardContent>
        </Card>

        {/* Development Notice */}
        {systemInfo.environment === 'development' && (
          <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-white text-xs">!</span>
                </div>
                <div>
                  <h4 className="font-medium text-orange-800 dark:text-orange-200">Development Mode</h4>
                  <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                    You're running in development mode with in-memory storage. 
                    All data will be lost when the server restarts.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}