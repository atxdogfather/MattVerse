import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Mail, Shield, Database, Server, Palette, FileEdit, Save, Loader2 } from "lucide-react"
import { useQuery, useMutation } from "@tanstack/react-query"
import { queryClient, apiRequest } from "@/lib/queryClient"
import { ThemeToggle } from "@/components/theme-toggle"
import { useToast } from "@/hooks/use-toast"
import { useState, useEffect } from "react"
import type { HeroContent, CTAContent, QuickAction } from "@shared/schema"

interface UserType {
  id: string
  email: string
  firstName: string
  lastName: string
  profileImageUrl?: string | null
}

interface AdminSession {
  isAdmin: boolean
  email?: string
}

interface SiteContentSection {
  id: string
  sectionKey: string
  title: string
  content: unknown
  updatedAt: string
}

export default function Settings() {
  useEffect(() => {
    document.title = "Settings | Matt Peterson Admin"
  }, [])

  const { toast } = useToast()
  
  // Fetch current user info (Replit auth)
  const { data: user, isLoading } = useQuery<UserType>({
    queryKey: ['/api/auth/user'],
  })

  // Fetch admin session status - always refetch, don't use stale cache
  const { data: adminSession } = useQuery<AdminSession>({
    queryKey: ['/api/admin/session'],
    staleTime: 0,
    gcTime: 0,
  })

  // Fetch site content
  const { data: siteContent, isLoading: contentLoading } = useQuery<SiteContentSection[]>({
    queryKey: ['/api/site-content'],
  })

  // Local state for editing
  const [heroData, setHeroData] = useState<HeroContent>({
    name: '',
    badge: '',
    tagline: '',
    bio: '',
    email: '',
    phone: '',
    linkedinUrl: ''
  })

  const [ctaData, setCtaData] = useState<CTAContent>({
    title: '',
    description: '',
    primaryButtonText: '',
    primaryButtonHref: '',
    secondaryButtonText: '',
    secondaryButtonEmail: ''
  })

  const [quickActions, setQuickActions] = useState<QuickAction[]>([])

  // Populate form data when site content loads
  useEffect(() => {
    if (siteContent) {
      const hero = siteContent.find(s => s.sectionKey === 'hero')
      const cta = siteContent.find(s => s.sectionKey === 'cta')
      const actions = siteContent.find(s => s.sectionKey === 'quick_actions')
      
      if (hero?.content) setHeroData(hero.content as HeroContent)
      if (cta?.content) setCtaData(cta.content as CTAContent)
      if (actions?.content) setQuickActions(actions.content as QuickAction[])
    }
  }, [siteContent])

  // Mutation for saving content
  const saveHeroMutation = useMutation({
    mutationFn: async (data: HeroContent) => {
      return await apiRequest('PUT', '/api/site-content/hero', {
        title: 'Hero Section',
        content: data
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/site-content'] })
      toast({ title: "Hero section saved", description: "Your changes have been saved." })
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save hero section. Make sure you're logged in as admin.", variant: "destructive" })
    }
  })

  const saveCtaMutation = useMutation({
    mutationFn: async (data: CTAContent) => {
      return await apiRequest('PUT', '/api/site-content/cta', {
        title: 'Call to Action',
        content: data
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/site-content'] })
      toast({ title: "CTA section saved", description: "Your changes have been saved." })
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save CTA section. Make sure you're logged in as admin.", variant: "destructive" })
    }
  })

  const saveQuickActionsMutation = useMutation({
    mutationFn: async (data: QuickAction[]) => {
      return await apiRequest('PUT', '/api/site-content/quick_actions', {
        title: 'Quick Actions',
        content: data
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/site-content'] })
      toast({ title: "Quick actions saved", description: "Your changes have been saved." })
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save quick actions. Make sure you're logged in as admin.", variant: "destructive" })
    }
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
            ) : adminSession?.isAdmin ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <Input 
                    id="admin-email" 
                    value={adminSession.email || ''} 
                    disabled 
                    className="bg-muted"
                    data-testid="input-admin-email"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Logged in as admin
                  </p>
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Input 
                    id="role" 
                    value="Site Administrator" 
                    disabled 
                    className="bg-muted"
                    data-testid="input-role"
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
              <Badge variant={adminSession?.isAdmin ? 'default' : 'secondary'}>
                {adminSession?.isAdmin ? 'Granted' : 'Restricted'}
              </Badge>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Content Management</span>
                <Badge variant={adminSession?.isAdmin ? 'default' : 'secondary'}>
                  {adminSession?.isAdmin ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Job Tracker</span>
                <Badge variant={adminSession?.isAdmin ? 'default' : 'secondary'}>
                  {adminSession?.isAdmin ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">System Settings</span>
                <Badge variant={adminSession?.isAdmin ? 'default' : 'secondary'}>
                  {adminSession?.isAdmin ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Site Content Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileEdit className="w-5 h-5" />
              Site Content Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            {contentLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : (
              <Tabs defaultValue="hero" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="hero" data-testid="tab-hero">Hero</TabsTrigger>
                  <TabsTrigger value="quick-actions" data-testid="tab-quick-actions">Quick Actions</TabsTrigger>
                  <TabsTrigger value="cta" data-testid="tab-cta">CTA</TabsTrigger>
                </TabsList>

                <TabsContent value="hero" className="space-y-4 mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="hero-name">Name</Label>
                      <Input
                        id="hero-name"
                        value={heroData.name}
                        onChange={(e) => setHeroData({ ...heroData, name: e.target.value })}
                        placeholder="Your name"
                        data-testid="input-hero-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-badge">Badge/Title</Label>
                      <Input
                        id="hero-badge"
                        value={heroData.badge}
                        onChange={(e) => setHeroData({ ...heroData, badge: e.target.value })}
                        placeholder="Current role"
                        data-testid="input-hero-badge"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="hero-tagline">Tagline</Label>
                    <Input
                      id="hero-tagline"
                      value={heroData.tagline}
                      onChange={(e) => setHeroData({ ...heroData, tagline: e.target.value })}
                      placeholder="Your professional tagline"
                      data-testid="input-hero-tagline"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="hero-bio">Bio</Label>
                    <Textarea
                      id="hero-bio"
                      value={heroData.bio}
                      onChange={(e) => setHeroData({ ...heroData, bio: e.target.value })}
                      placeholder="Your professional bio"
                      rows={4}
                      data-testid="input-hero-bio"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="hero-email">Email</Label>
                      <Input
                        id="hero-email"
                        type="email"
                        value={heroData.email}
                        onChange={(e) => setHeroData({ ...heroData, email: e.target.value })}
                        placeholder="your@email.com"
                        data-testid="input-hero-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-phone">Phone</Label>
                      <Input
                        id="hero-phone"
                        value={heroData.phone}
                        onChange={(e) => setHeroData({ ...heroData, phone: e.target.value })}
                        placeholder="555-555-5555"
                        data-testid="input-hero-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="hero-linkedin">LinkedIn URL</Label>
                      <Input
                        id="hero-linkedin"
                        value={heroData.linkedinUrl}
                        onChange={(e) => setHeroData({ ...heroData, linkedinUrl: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                        data-testid="input-hero-linkedin"
                      />
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => saveHeroMutation.mutate(heroData)}
                    disabled={saveHeroMutation.isPending}
                    data-testid="button-save-hero"
                  >
                    {saveHeroMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save Hero Section
                  </Button>
                </TabsContent>

                <TabsContent value="quick-actions" className="space-y-4 mt-4">
                  {quickActions.map((action, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Title</Label>
                          <Input
                            value={action.title}
                            onChange={(e) => {
                              const updated = [...quickActions]
                              updated[index] = { ...action, title: e.target.value }
                              setQuickActions(updated)
                            }}
                            data-testid={`input-action-title-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Link (href)</Label>
                          <Input
                            value={action.href}
                            onChange={(e) => {
                              const updated = [...quickActions]
                              updated[index] = { ...action, href: e.target.value }
                              setQuickActions(updated)
                            }}
                            data-testid={`input-action-href-${index}`}
                          />
                        </div>
                      </div>
                      <div className="mt-2">
                        <Label>Description</Label>
                        <Input
                          value={action.description}
                          onChange={(e) => {
                            const updated = [...quickActions]
                            updated[index] = { ...action, description: e.target.value }
                            setQuickActions(updated)
                          }}
                          data-testid={`input-action-description-${index}`}
                        />
                      </div>
                    </Card>
                  ))}
                  
                  <Button 
                    onClick={() => saveQuickActionsMutation.mutate(quickActions)}
                    disabled={saveQuickActionsMutation.isPending}
                    data-testid="button-save-quick-actions"
                  >
                    {saveQuickActionsMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save Quick Actions
                  </Button>
                </TabsContent>

                <TabsContent value="cta" className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="cta-title">Title</Label>
                    <Input
                      id="cta-title"
                      value={ctaData.title}
                      onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                      placeholder="Call to action title"
                      data-testid="input-cta-title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="cta-description">Description</Label>
                    <Textarea
                      id="cta-description"
                      value={ctaData.description}
                      onChange={(e) => setCtaData({ ...ctaData, description: e.target.value })}
                      placeholder="Call to action description"
                      rows={3}
                      data-testid="input-cta-description"
                    />
                  </div>
                  
                  <Separator />
                  <h4 className="font-medium">Primary Button</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cta-primary-text">Button Text</Label>
                      <Input
                        id="cta-primary-text"
                        value={ctaData.primaryButtonText}
                        onChange={(e) => setCtaData({ ...ctaData, primaryButtonText: e.target.value })}
                        placeholder="Start a Conversation"
                        data-testid="input-cta-primary-text"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cta-primary-href">Button Link</Label>
                      <Input
                        id="cta-primary-href"
                        value={ctaData.primaryButtonHref}
                        onChange={(e) => setCtaData({ ...ctaData, primaryButtonHref: e.target.value })}
                        placeholder="/chat"
                        data-testid="input-cta-primary-href"
                      />
                    </div>
                  </div>
                  
                  <Separator />
                  <h4 className="font-medium">Secondary Button</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cta-secondary-text">Button Text</Label>
                      <Input
                        id="cta-secondary-text"
                        value={ctaData.secondaryButtonText}
                        onChange={(e) => setCtaData({ ...ctaData, secondaryButtonText: e.target.value })}
                        placeholder="Send Email"
                        data-testid="input-cta-secondary-text"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cta-secondary-email">Email Address</Label>
                      <Input
                        id="cta-secondary-email"
                        type="email"
                        value={ctaData.secondaryButtonEmail}
                        onChange={(e) => setCtaData({ ...ctaData, secondaryButtonEmail: e.target.value })}
                        placeholder="your@email.com"
                        data-testid="input-cta-secondary-email"
                      />
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => saveCtaMutation.mutate(ctaData)}
                    disabled={saveCtaMutation.isPending}
                    data-testid="button-save-cta"
                  >
                    {saveCtaMutation.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save CTA Section
                  </Button>
                </TabsContent>
              </Tabs>
            )}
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