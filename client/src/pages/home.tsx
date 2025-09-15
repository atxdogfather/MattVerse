import { HeroSection } from "@/components/hero-section"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { LatestBlogPosts } from "@/components/latest-blog-posts"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageSquare, FileText, Lightbulb, ArrowRight } from "lucide-react"
import { Link } from "wouter"

export default function Home() {
  const quickActions = [
    {
      title: "Chat with Matt",
      description: "Ask questions about my experience and background",
      icon: MessageSquare,
      href: "/chat",
      color: "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
    },
    {
      title: "View Resume",
      description: "Detailed professional experience and achievements",
      icon: FileText,
      href: "/resume",
      color: "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300"
    },
    {
      title: "Innovation Lab",
      description: "Explore current projects, experiments, and strategic insights",
      icon: Lightbulb,
      href: "/innovation",
      color: "bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300"
    }
  ]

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
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => (
              <Card key={action.title} className="hover-elevate transition-all duration-200">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-4`}>
                    <action.icon className="w-6 h-6" />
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
            ))}
          </div>
        </div>
      </section>
      
      <PortfolioGrid />
      
      <LatestBlogPosts />
      
      {/* Call to Action */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Let's Build Together</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Always excited to discuss product strategy, share insights, and collaborate on innovative challenges that shape the future of technology.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/chat">
              <Button size="lg" className="gap-2">
                <MessageSquare className="w-5 h-5" />
                Start a Conversation
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.location.href = 'mailto:mattdpeterson@gmail.com'}
            >
              Send Email
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}