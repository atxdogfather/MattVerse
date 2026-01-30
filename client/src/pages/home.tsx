import { useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { LatestBlogPosts } from "@/components/latest-blog-posts"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, FileText, Lightbulb, ArrowRight, Loader2 } from "lucide-react"
import { Link } from "wouter"
import { useQuery } from "@tanstack/react-query"
import type { QuickAction, CTAContent } from "@shared/schema"

const iconMap: Record<string, typeof MessageSquare> = {
  MessageSquare,
  FileText,
  Lightbulb
}

interface SiteContentSection<T = unknown> {
  id: string
  sectionKey: string
  title: string
  content: T
}

export default function Home() {
  useEffect(() => {
    document.title = "Matt Peterson | Product-Led Operations Executive"
  }, [])

  const { data: quickActionsData, isLoading: actionsLoading } = useQuery<SiteContentSection<QuickAction[]>>({
    queryKey: ['/api/site-content', 'quick_actions'],
  })

  const { data: ctaData, isLoading: ctaLoading } = useQuery<SiteContentSection<CTAContent>>({
    queryKey: ['/api/site-content', 'cta'],
  })

  const quickActions = quickActionsData?.content || [
    { title: "Chat with Matt", description: "Ask questions about my experience", icon: "MessageSquare", href: "/chat", colorClass: "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300" },
    { title: "View Resume", description: "Detailed professional experience", icon: "FileText", href: "/resume", colorClass: "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300" },
    { title: "Innovation Lab", description: "Explore projects and insights", icon: "Lightbulb", href: "/innovation", colorClass: "bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300" }
  ]

  const cta = ctaData?.content || {
    title: "Let's Build Together",
    description: "Always excited to discuss product strategy, share insights, and collaborate on innovative challenges.",
    primaryButtonText: "Start a Conversation",
    primaryButtonHref: "/chat",
    secondaryButtonText: "Send Email",
    secondaryButtonEmail: "mattdpeterson@gmail.com"
  }

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Quick Actions */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Explore & Connect</h2>
            <p className="text-muted-foreground">
              Discover insights, innovations, and connect with my work
            </p>
          </div>
          
          {actionsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickActions.map((action) => {
                const IconComponent = iconMap[action.icon] || MessageSquare
                return (
                  <Card key={action.title} className="hover-elevate transition-all duration-200">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-lg ${action.colorClass} flex items-center justify-center mb-4`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold mb-2">{action.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {action.description}
                      </p>
                      <Link href={action.href}>
                        <Button variant="outline" size="sm" className="gap-2 w-full">
                          Go to {action.title}
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>
      
      <PortfolioGrid />
      
      <LatestBlogPosts />
      
      {/* Call to Action */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          {ctaLoading ? (
            <Loader2 className="w-8 h-8 animate-spin mx-auto" />
          ) : (
            <>
              <h2 className="text-3xl font-bold mb-4">{cta.title}</h2>
              <p className="text-lg text-muted-foreground mb-8">
                {cta.description}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href={cta.primaryButtonHref}>
                  <Button size="lg" className="gap-2">
                    <MessageSquare className="w-5 h-5" />
                    {cta.primaryButtonText}
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.location.href = `mailto:${cta.secondaryButtonEmail}`}
                >
                  {cta.secondaryButtonText}
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}