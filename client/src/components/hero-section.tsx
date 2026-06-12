import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink, Linkedin, Mail, Phone, Loader2 } from "lucide-react"
import { useQuery } from "@tanstack/react-query"
import type { HeroContent } from "@shared/schema"

interface SiteContentSection {
  id: string
  sectionKey: string
  title: string
  content: HeroContent
}

export function HeroSection() {
  const { data: heroSection, isLoading } = useQuery<SiteContentSection>({
    queryKey: ['/api/site-content', 'hero'],
  })

  const hero = heroSection?.content || {
    name: 'Matt D. Peterson',
    badge: 'Senior Director, Data Services at ReSource Pro',
    tagline: 'Building AI-Native Data Products at the Intersection of Insurance & Technology',
    bio: 'Currently building an AI-native data services business at ReSource Pro, a market-leading insurance operations firm. Passionate about sharing insights on product strategy, AI governance, and scaling technology organizations through clarity of context and operational discipline.',
    email: 'mattdpeterson@gmail.com',
    phone: '404-218-5174',
    linkedinUrl: 'https://www.linkedin.com/in/mattdpeterson/'
  }

  const handleDownloadResume = () => {
    window.open('/matthew-peterson-resume.pdf', '_blank')
  }

  const handleViewLinkedIn = () => {
    window.open(hero.linkedinUrl, '_blank')
  }

  const handleEmailContact = () => {
    window.location.href = `mailto:${hero.email}`
  }

  const handlePhoneContact = () => {
    window.location.href = `tel:${hero.phone}`
  }

  if (isLoading) {
    return (
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto" />
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <Badge variant="secondary" className="mb-4">
            {hero.badge}
          </Badge>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {hero.name}
        </h1>
        
        <h2 className="text-xl md:text-2xl text-muted-foreground mb-8 font-medium">
          {hero.tagline}
        </h2>
        
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          {hero.bio}
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button 
            onClick={handleDownloadResume}
            data-testid="button-download-resume"
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleViewLinkedIn}
            data-testid="button-linkedin"
            className="gap-2"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
            <ExternalLink className="w-3 h-3" />
          </Button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <button 
            onClick={handlePhoneContact}
            className="flex items-center gap-2 hover:text-foreground transition-colors"
            data-testid="button-phone"
          >
            <Phone className="w-4 h-4" />
            {hero.phone}
          </button>
          
          <button 
            onClick={handleEmailContact}
            className="flex items-center gap-2 hover:text-foreground transition-colors"
            data-testid="button-email"
          >
            <Mail className="w-4 h-4" />
            {hero.email}
          </button>
        </div>
      </div>
    </section>
  )
}