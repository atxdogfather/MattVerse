import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { PlusCircle, Edit, Trash2, Eye, Clock, Calendar, Hash } from "lucide-react"
import { useQuery, useMutation, QueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { insertContentSchema } from "@shared/schema"
import { apiRequest, queryClient } from "@/lib/queryClient"
import { useToast } from "@/hooks/use-toast"
import type { Content, InsertContent } from "@shared/schema"
import { z } from "zod"

const createContentSchema = insertContentSchema.extend({
  tags: z.string().optional().transform(val => val ? val.split(',').map(t => t.trim()).filter(t => t.length > 0) : [])
})

type CreateContentForm = z.infer<typeof createContentSchema>

const contentTypes = [
  { value: 'blog', label: 'Blog Post' },
  { value: 'document', label: 'Document' },
  { value: 'presentation', label: 'Presentation' }
]

const innovationCategories = [
  { value: 'agencykpi', label: 'AgencyKPI', description: 'InsurTech platform work' },
  { value: 'ai', label: 'AI Experimentations', description: 'Machine learning research' },
  { value: 'strategy', label: 'Technology Strategy', description: 'Strategic frameworks' }
]

const statusOptions = [
  { value: 'experimental', label: 'Experimental', description: 'Research and experiments' },
  { value: 'active', label: 'Active', description: 'Currently working on' },
  { value: 'completed', label: 'Completed', description: 'Finished projects' }
]

export default function ContentManager() {
  useEffect(() => {
    document.title = "Content Manager | Matt Peterson Admin"
  }, [])

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingContent, setEditingContent] = useState<Content | null>(null)
  const { toast } = useToast()

  // Fetch content
  const { data: content = [], isLoading, error } = useQuery<Content[]>({
    queryKey: ['/api/content'],
  })

  // Create content mutation
  const createMutation = useMutation({
    mutationFn: (data: InsertContent) => apiRequest('POST', '/api/content', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] })
      setIsCreateDialogOpen(false)
      toast({
        title: "Content created",
        description: "Your content has been created successfully.",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error creating content",
        description: error.message || "Failed to create content",
        variant: "destructive",
      })
    },
  })

  // Update content mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: Partial<InsertContent> }) => 
      apiRequest('PUT', `/api/content/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] })
      setEditingContent(null)
      toast({
        title: "Content updated",
        description: "Your content has been updated successfully.",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error updating content",
        description: error.message || "Failed to update content",
        variant: "destructive",
      })
    },
  })

  // Delete content mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest('DELETE', `/api/content/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] })
      toast({
        title: "Content deleted",
        description: "Content has been deleted successfully.",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error deleting content",
        description: error.message || "Failed to delete content",
        variant: "destructive",
      })
    },
  })

  // Form setup
  const form = useForm<CreateContentForm>({
    resolver: zodResolver(createContentSchema),
    defaultValues: {
      title: "",
      slug: "",
      type: "blog",
      content: "",
      excerpt: "",
      tags: [],
      published: "false",
    },
  })

  const onSubmit = (data: CreateContentForm) => {
    const submitData: InsertContent = {
      ...data,
      tags: Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
    }

    if (editingContent) {
      updateMutation.mutate({ id: editingContent.id, data: submitData })
    } else {
      createMutation.mutate(submitData)
    }
  }

  const handleEdit = (contentItem: Content) => {
    setEditingContent(contentItem)
    form.reset({
      title: contentItem.title,
      slug: contentItem.slug,
      type: contentItem.type,
      content: contentItem.content,
      excerpt: contentItem.excerpt || "",
      tags: contentItem.tags || [],
      published: contentItem.published,
    })
    setIsCreateDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this content?')) {
      deleteMutation.mutate(id)
    }
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  const formatDate = (date: Date | null) => {
    if (!date) return 'No date'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getInnovationCategory = (tags: string[] | null) => {
    if (!tags) return null
    if (tags.some(tag => tag.toLowerCase().includes('agencykpi') || tag.toLowerCase().includes('insurtech'))) {
      return 'AgencyKPI'
    }
    if (tags.some(tag => tag.toLowerCase().includes('ai') || tag.toLowerCase().includes('machine learning'))) {
      return 'AI Experimentations'
    }
    if (tags.some(tag => tag.toLowerCase().includes('strategy'))) {
      return 'Technology Strategy'
    }
    return null
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-4 bg-muted rounded w-full mb-2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-8 text-center">
          <h2 className="text-lg font-semibold mb-2 text-destructive">Error Loading Content</h2>
          <p className="text-muted-foreground">Failed to load content. Please try again.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="page-title">Content Manager</h1>
          <p className="text-muted-foreground">
            Manage blog posts, documents, and Innovation Lab content
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="gap-2" 
              onClick={() => {
                setEditingContent(null)
                form.reset()
              }}
              data-testid="button-create-content"
            >
              <PlusCircle className="w-4 h-4" />
              Create Content
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingContent ? 'Edit Content' : 'Create New Content'}
              </DialogTitle>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter content title"
                            onChange={(e) => {
                              field.onChange(e)
                              if (!editingContent) {
                                form.setValue('slug', generateSlug(e.target.value))
                              }
                            }}
                            data-testid="input-title"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Slug</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="url-friendly-slug" data-testid="input-slug" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-type">
                              <SelectValue placeholder="Select content type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {contentTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="published"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Publish Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-published">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="false">Draft</SelectItem>
                            <SelectItem value="true">Published</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="excerpt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Excerpt</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          value={field.value || ''}
                          placeholder="Brief description for Innovation Lab showcase..."
                          rows={3}
                          data-testid="textarea-excerpt"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="tags"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tags</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="agencykpi, ai, machine learning, experimental"
                          data-testid="input-tags"
                        />
                      </FormControl>
                      <div className="text-xs text-muted-foreground">
                        Comma-separated. Use: agencykpi, ai, machine learning, strategy, experimental, completed
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Write your content here..."
                          rows={8}
                          data-testid="textarea-content"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                    data-testid="button-cancel"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    data-testid="button-save"
                  >
                    {createMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save Content'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Content Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Hash className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Content</p>
                <p className="text-2xl font-bold">{content.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-2xl font-bold">
                  {content.filter(c => c.published === 'true').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500/10 rounded-full flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Drafts</p>
                <p className="text-2xl font-bold">
                  {content.filter(c => c.published === 'false').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content List */}
      <div className="space-y-4">
        {content.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <h3 className="text-lg font-semibold mb-2">No content yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first blog post or Innovation Lab content.
              </p>
              <Button onClick={() => setIsCreateDialogOpen(true)} data-testid="button-create-first">
                <PlusCircle className="w-4 h-4 mr-2" />
                Create Content
              </Button>
            </CardContent>
          </Card>
        ) : (
          content.map((item) => (
            <Card key={item.id} className="hover-elevate" data-testid={`content-card-${item.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg" data-testid={`content-title-${item.id}`}>
                        {item.title}
                      </h3>
                      <Badge variant={item.published === 'true' ? 'default' : 'secondary'}>
                        {item.published === 'true' ? 'Published' : 'Draft'}
                      </Badge>
                      {getInnovationCategory(item.tags) && (
                        <Badge variant="outline">
                          {getInnovationCategory(item.tags)}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.createdAt)}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {item.type}
                      </Badge>
                    </div>
                    
                    {item.excerpt && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    )}
                    
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.tags.slice(0, 5).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {item.tags.length > 5 && (
                          <Badge variant="outline" className="text-xs">
                            +{item.tags.length - 5} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(item)}
                      data-testid={`button-edit-${item.id}`}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-${item.id}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}