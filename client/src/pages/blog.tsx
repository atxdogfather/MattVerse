import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, Clock, ArrowRight, FileText } from "lucide-react"
import { Link } from "wouter"

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  tags: string[]
  published: boolean
  publishedAt: string
  readTime: number
  type: 'blog' | 'document' | 'presentation'
}

//todo: remove mock functionality - replace with real data from backend
const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Product Teams That Scale: Lessons from Digital Turbine',
    slug: 'building-product-teams-that-scale',
    excerpt: 'How I grew a product team from 2 to 7 while maintaining quality and increasing revenue by 20% in 8 months.',
    content: '...',
    tags: ['Product Management', 'Team Building', 'Leadership'],
    published: true,
    publishedAt: '2025-01-15',
    readTime: 8,
    type: 'blog'
  },
  {
    id: '2', 
    title: 'The Art of Startup Acquisition: Set.fm to PledgeMusic',
    slug: 'startup-acquisition-setfm-pledgemusic',
    excerpt: 'Insights from successfully building and selling a music tech startup, including lessons learned and key decisions.',
    content: '...',
    tags: ['Startups', 'M&A', 'Music Tech'],
    published: true,
    publishedAt: '2025-01-10',
    readTime: 12,
    type: 'blog'
  },
  {
    id: '3',
    title: 'Data-Driven Product Development Framework',
    slug: 'data-driven-product-development',
    excerpt: 'A practical framework for implementing business intelligence practices that drove 400% revenue growth.',
    content: '...',
    tags: ['Product Strategy', 'Data Analytics', 'Business Intelligence'],
    published: true,
    publishedAt: '2025-01-05',
    readTime: 15,
    type: 'document'
  },
  {
    id: '4',
    title: 'Mobile Video Distribution: Samsung Media Hub Case Study',
    slug: 'samsung-media-hub-case-study',
    excerpt: 'Deep dive into launching a mobile video service in 6 months, from studio negotiations to carrier partnerships.',
    content: '...',
    tags: ['Mobile', 'Video', 'Product Launch'],
    published: true,
    publishedAt: '2024-12-28',
    readTime: 10,
    type: 'document'
  }
]

const contentTypes = [
  { value: 'all', label: 'All Content' },
  { value: 'blog', label: 'Blog Posts' },
  { value: 'document', label: 'Documents' },
  { value: 'presentation', label: 'Presentations' }
]

export default function Blog() {
  useEffect(() => {
    document.title = "Blog | Matt Peterson"
  }, [])

  const [posts] = useState<BlogPost[]>(mockPosts)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedTag, setSelectedTag] = useState('all')

  // Get all unique tags
  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)))

  // Filter posts based on search and filters
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || post.type === selectedType
    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag)
    
    return matchesSearch && matchesType && matchesTag && post.published
  })

  const getTypeIcon = (type: BlogPost['type']) => {
    switch (type) {
      case 'blog':
        return <FileText className="w-4 h-4" />
      case 'document':
        return <FileText className="w-4 h-4" />
      case 'presentation':
        return <FileText className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getTypeBadgeColor = (type: BlogPost['type']) => {
    switch (type) {
      case 'blog':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'document':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'presentation':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      default:
        return ''
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Content & Insights</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Thoughts on product development, leadership, startups, and lessons learned 
          from building products that scale.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search articles and documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-content"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-content-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {contentTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-tag">
                <SelectValue placeholder="Filter by tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                {allTags.map(tag => (
                  <SelectItem key={tag} value={tag}>
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <Card 
            key={post.id} 
            className="hover-elevate transition-all duration-200 flex flex-col"
            data-testid={`card-post-${post.slug}`}
          >
            <CardHeader className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <Badge 
                  variant="secondary" 
                  className={`${getTypeBadgeColor(post.type)} text-xs capitalize flex items-center gap-1`}
                >
                  {getTypeIcon(post.type)}
                  {post.type}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {post.readTime} min
                </div>
              </div>
              
              <CardTitle className="text-lg line-clamp-2 mb-2">
                {post.title}
              </CardTitle>
              
              <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {new Date(post.publishedAt).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 2).map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {post.tags.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{post.tags.length - 2}
                  </Badge>
                )}
              </div>
              
              <Link href={`/blog/${post.slug}`}>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full gap-2"
                  data-testid={`button-read-${post.slug}`}
                >
                  Read {post.type === 'blog' ? 'Article' : 'Document'}
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No content found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('')
                setSelectedType('all')
                setSelectedTag('all')
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Call to Action */}
      <section className="mt-16 text-center bg-muted/30 rounded-lg p-8">
        <h3 className="text-2xl font-bold mb-4">Want to Discuss These Topics?</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          I enjoy discussing product strategy, team building, and startup experiences. 
          Feel free to reach out if any of these topics resonate with you.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/chat">
            <Button className="gap-2">
              Start a Conversation
            </Button>
          </Link>
          <Button 
            variant="outline"
            onClick={() => window.location.href = 'mailto:mattdpeterson@gmail.com'}
          >
            Send Email
          </Button>
        </div>
      </section>
    </div>
  )
}