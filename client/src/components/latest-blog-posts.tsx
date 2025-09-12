import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight, Clock } from "lucide-react"
import { Link } from "wouter"

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  tags: string[]
  publishedAt: string
  readTime: number
  type: string
}

// Mock data for latest blog posts - this matches the data structure from blog.tsx
const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Product Teams That Scale: Lessons from Digital Turbine',
    slug: 'building-product-teams-that-scale',
    excerpt: 'How I grew a product team from 2 to 7 while maintaining quality and increasing revenue by 20% in 8 months.',
    tags: ['Product Management', 'Team Building', 'Leadership'],
    publishedAt: '2025-01-15',
    readTime: 8,
    type: 'blog'
  },
  {
    id: '2', 
    title: 'The Art of Startup Acquisition: Set.fm to PledgeMusic',
    slug: 'startup-acquisition-setfm-pledgemusic',
    excerpt: 'Insights from successfully building and selling a music tech startup, including lessons learned and key decisions.',
    tags: ['Startups', 'M&A', 'Music Tech'],
    publishedAt: '2025-01-10',
    readTime: 12,
    type: 'blog'
  },
  {
    id: '3',
    title: 'Data-Driven Product Development Framework',
    slug: 'data-driven-product-development',
    excerpt: 'A practical framework for implementing business intelligence practices that drove 400% revenue growth.',
    tags: ['Product Strategy', 'Data Analytics', 'Business Intelligence'],
    publishedAt: '2025-01-05',
    readTime: 15,
    type: 'blog'
  }
]

export function LatestBlogPosts() {
  // Get the latest 3 blog posts sorted by publishedAt date
  const latestPosts = mockPosts
    .filter(post => post.type === 'blog')
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3)

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4">Latest Blog Posts</h2>
          <p className="text-muted-foreground mb-6">
            Insights on product management, leadership, and building scalable teams
          </p>
          <Link href="/blog">
            <Button variant="outline" className="gap-2" data-testid="button-view-all-posts">
              View All Posts
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <Card key={post.id} className="hover-elevate transition-all duration-200" data-testid={`card-blog-post-${post.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span data-testid={`text-date-${post.id}`}>{formatDate(post.publishedAt)}</span>
                  <Clock className="w-4 h-4 ml-2" />
                  <span data-testid={`text-read-time-${post.id}`}>{post.readTime} min read</span>
                </div>
                <h3 className="font-semibold leading-tight line-clamp-2" data-testid={`text-title-${post.id}`}>
                  {post.title}
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3" data-testid={`text-excerpt-${post.id}`}>
                  {post.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs" data-testid={`badge-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                      {tag}
                    </Badge>
                  ))}
                  {post.tags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{post.tags.length - 2} more
                    </Badge>
                  )}
                </div>
                
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="outline" size="sm" className="w-full gap-2" data-testid={`button-read-post-${post.id}`}>
                    Read More
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}