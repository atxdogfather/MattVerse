import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, Lightbulb, Cpu, TrendingUp } from "lucide-react"
import { Link } from "wouter"
import { useQuery } from "@tanstack/react-query"
import type { Content } from "@shared/schema"

// Helper function to determine innovation category from tags
const getInnovationCategory = (tags: string[] | null): string => {
  if (!tags) return 'Technology Strategy'
  if (tags.some(tag => tag.toLowerCase().includes('resourcepro') || tag.toLowerCase().includes('resource pro') || tag.toLowerCase().includes('agencykpi') || tag.toLowerCase().includes('insurtech'))) {
    return 'InsurTech & Data'
  }
  if (tags.some(tag => tag.toLowerCase().includes('ai') || tag.toLowerCase().includes('machine learning') || tag.toLowerCase().includes('nlp'))) {
    return 'AI Experimentations'
  }
  return 'Technology Strategy'
}

// Helper function to estimate read time from content length
const estimateReadTime = (content: string): number => {
  const wordsPerMinute = 200
  const wordCount = content.split(' ').length
  return Math.ceil(wordCount / wordsPerMinute)
}

// Helper function to determine project status from tags
const getProjectStatus = (tags: string[] | null): 'active' | 'completed' | 'experimental' => {
  if (!tags) return 'active'
  if (tags.some(tag => tag.toLowerCase().includes('completed'))) return 'completed'
  if (tags.some(tag => tag.toLowerCase().includes('experimental') || tag.toLowerCase().includes('research'))) return 'experimental'
  return 'active'
}

// Transform content data to innovation project format
const transformContentToProject = (content: Content) => {
  return {
    id: content.id,
    title: content.title,
    slug: content.slug,
    excerpt: content.excerpt || content.content.substring(0, 200) + '...',
    category: getInnovationCategory(content.tags),
    tags: content.tags || [],
    publishedAt: content.createdAt ? content.createdAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    readTime: estimateReadTime(content.content),
    status: getProjectStatus(content.tags)
  }
}

const categories = [
  { 
    name: 'All Projects', 
    value: 'all', 
    icon: Lightbulb,
    description: 'All innovation projects and experiments'
  },
  { 
    name: 'InsurTech & Data', 
    value: 'InsurTech & Data', 
    icon: TrendingUp,
    description: 'Data platform, AI governance, and InsurTech work'
  },
  { 
    name: 'AI Experimentations', 
    value: 'AI Experimentations', 
    icon: Cpu,
    description: 'Machine learning and AI research projects'
  },
  { 
    name: 'Technology Strategy', 
    value: 'Technology Strategy', 
    icon: Calendar,
    description: 'Strategic frameworks and methodologies'
  }
]

const statusColors = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  experimental: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
}

export default function Innovation() {
  useEffect(() => {
    document.title = "Innovation Lab | Matt Peterson"
  }, [])

  const [selectedCategory, setSelectedCategory] = useState('all')

  // Fetch content from backend
  const { data: contentData, isLoading, error } = useQuery<Content[]>({
    queryKey: ['/api/content'],
  })

  // Filter and transform content to innovation projects
  const innovationProjects = (contentData || [])
    .filter(content => 
      content.published === 'true' && 
      (content.type === 'blog' || content.type === 'document')
    )
    .map(transformContentToProject)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  const filteredProjects = selectedCategory === 'all' 
    ? innovationProjects 
    : innovationProjects.filter(project => project.category === selectedCategory)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="h-10 bg-muted rounded-lg w-64 mx-auto mb-4"></div>
            <div className="h-6 bg-muted rounded w-96 mx-auto"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-10 bg-muted rounded-lg w-32"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="h-6 bg-muted rounded w-20"></div>
                    <div className="h-6 bg-muted rounded w-24"></div>
                  </div>
                  <div className="h-4 bg-muted rounded w-32 mb-2"></div>
                  <div className="h-6 bg-muted rounded w-full mb-3"></div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="h-4 bg-muted rounded w-full mb-2"></div>
                  <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="h-6 bg-muted rounded w-16"></div>
                    <div className="h-6 bg-muted rounded w-20"></div>
                  </div>
                  <div className="h-8 bg-muted rounded w-full"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-destructive">Unable to Load Innovation Lab</h2>
            <p className="text-muted-foreground mb-6">
              There was an error loading the innovation projects. Please try again later.
            </p>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline"
              data-testid="button-retry"
            >
              Retry
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="page-title">Innovation Lab</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Exploring the intersection of product strategy, artificial intelligence, and scalable technology. 
            Currently building AI-native data products and governance frameworks at ReSource Pro while sharing insights on operational leadership and emerging technology.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                  selectedCategory === category.value
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background hover:bg-muted border-border hover-elevate'
                }`}
                data-testid={`filter-${category.value.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </button>
            ))}
          </div>
          
          {selectedCategory !== 'all' && (
            <div className="text-center mt-4">
              <p className="text-muted-foreground">
                {categories.find(cat => cat.value === selectedCategory)?.description}
              </p>
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover-elevate transition-all duration-200" data-testid={`project-card-${project.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant="secondary" 
                    className={statusColors[project.status]}
                    data-testid={`badge-status-${project.id}`}
                  >
                    {project.status}
                  </Badge>
                  <Badge variant="outline" data-testid={`badge-category-${project.id}`}>
                    {project.category}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span data-testid={`date-${project.id}`}>{formatDate(project.publishedAt)}</span>
                  <Clock className="w-4 h-4 ml-2" />
                  <span data-testid={`read-time-${project.id}`}>{project.readTime} min read</span>
                </div>
                
                <h3 className="font-semibold leading-tight line-clamp-2 mb-3" data-testid={`title-${project.id}`}>
                  {project.title}
                </h3>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3" data-testid={`excerpt-${project.id}`}>
                  {project.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs" data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.tags.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <Link href={`/blog/${project.slug}`}>
                  <Button variant="outline" size="sm" className="w-full gap-2" data-testid={`button-read-more-${project.id}`}>
                    Read More
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12" data-testid="no-projects-message">
            <Lightbulb className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground">
              No projects match the selected category. Try selecting a different filter.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-muted/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Interested in Collaborating?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              These projects represent my current thinking and experimentation. I'm always excited to discuss 
              these approaches, share insights, or explore potential collaborations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/chat">
                <Button size="lg" className="gap-2" data-testid="button-chat">
                  <Lightbulb className="w-5 h-5" />
                  Discuss Ideas
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline" size="lg" className="gap-2" data-testid="button-blog">
                  <ArrowRight className="w-5 h-5" />
                  View All Posts
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}