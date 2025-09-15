import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, Lightbulb, Cpu, TrendingUp } from "lucide-react"
import { Link } from "wouter"
import { useState } from "react"

interface InnovationProject {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  tags: string[]
  publishedAt: string
  readTime: number
  status: 'active' | 'completed' | 'experimental'
}

// Mock data for innovation projects categorized by the three focus areas
const innovationProjects: InnovationProject[] = [
  {
    id: '1',
    title: 'Real-Time Analytics Dashboard for Insurance Networks',
    slug: 'realtime-analytics-dashboard',
    excerpt: 'Building interactive embedded analytics with Databricks and Sigma, achieving 95% time-savings in M&A data gathering for insurance networks.',
    category: 'AgencyKPI',
    tags: ['Databricks', 'Sigma', 'Analytics', 'InsurTech'],
    publishedAt: '2025-01-18',
    readTime: 12,
    status: 'active'
  },
  {
    id: '2',
    title: 'AI-Powered Risk Assessment Framework',
    slug: 'ai-risk-assessment-framework',
    excerpt: 'Experimenting with machine learning models to predict insurance risk patterns and optimize carrier appetite matching.',
    category: 'AI Experimentations',
    tags: ['Machine Learning', 'Risk Assessment', 'Insurance'],
    publishedAt: '2025-01-15',
    readTime: 15,
    status: 'experimental'
  },
  {
    id: '3',
    title: 'Scaling Product Teams: From 2 to 7 While Maintaining Quality',
    slug: 'scaling-product-teams-strategy',
    excerpt: 'Strategic framework for rapid team expansion while maintaining product quality and increasing revenue by 20% in 8 months.',
    category: 'Technology Strategy',
    tags: ['Team Building', 'Product Management', 'Strategy'],
    publishedAt: '2025-01-12',
    readTime: 10,
    status: 'completed'
  },
  {
    id: '4',
    title: 'Carrier Integration Platform Architecture',
    slug: 'carrier-integration-platform',
    excerpt: 'Designing scalable integration patterns to connect with 100+ insurance carriers and 9 largest management systems.',
    category: 'AgencyKPI',
    tags: ['Integration', 'Architecture', 'Scalability'],
    publishedAt: '2025-01-08',
    readTime: 8,
    status: 'active'
  },
  {
    id: '5',
    title: 'Natural Language Processing for Policy Documents',
    slug: 'nlp-policy-documents',
    excerpt: 'Building AI models to extract key information from insurance policy documents and automate compliance checking.',
    category: 'AI Experimentations',
    tags: ['NLP', 'Document Processing', 'Automation'],
    publishedAt: '2025-01-05',
    readTime: 14,
    status: 'experimental'
  },
  {
    id: '6',
    title: 'Platform Consolidation Strategy: Databricks Migration',
    slug: 'platform-consolidation-databricks',
    excerpt: 'Technical strategy for consolidating disparate data systems into unified Databricks platform for improved analytics capabilities.',
    category: 'Technology Strategy',
    tags: ['Data Strategy', 'Platform Migration', 'Databricks'],
    publishedAt: '2025-01-02',
    readTime: 18,
    status: 'completed'
  }
]

const categories = [
  { 
    name: 'All Projects', 
    value: 'all', 
    icon: Lightbulb,
    description: 'All innovation projects and experiments'
  },
  { 
    name: 'AgencyKPI', 
    value: 'AgencyKPI', 
    icon: TrendingUp,
    description: 'Current work building InsurTech platform'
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
  const [selectedCategory, setSelectedCategory] = useState('all')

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

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="page-title">Innovation Lab</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Exploring the intersection of product strategy, artificial intelligence, and scalable technology solutions. 
            Currently building the future of InsurTech while experimenting with cutting-edge approaches to data analytics and team scaling.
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