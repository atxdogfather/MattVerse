import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink, Linkedin, Mail, Phone } from "lucide-react"

export function HeroSection() {
  const handleDownloadResume = () => {
    console.log('Download resume triggered')
    // TODO: Implement PDF download
  }

  const handleViewLinkedIn = () => {
    window.open('https://www.linkedin.com/in/mattdpeterson/', '_blank')
  }

  const handleEmailContact = () => {
    window.location.href = 'mailto:mattdpeterson@gmail.com'
  }

  const handlePhoneContact = () => {
    window.location.href = 'tel:404-218-5174'
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <Badge variant="secondary" className="mb-4">
            Chief Product Officer at AgencyKPI
          </Badge>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Matt D. Peterson
        </h1>
        
        <h2 className="text-xl md:text-2xl text-muted-foreground mb-8 font-medium">
          Software Product Development & Operations Executive
        </h2>
        
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Innovative and analytical product development leader offering expertise in the creation and execution of product mission, strategy, and roadmap. Known for leveraging lean methodologies to deliver high performance, disruptive consumer applications.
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
            404-218-5174
          </button>
          
          <button 
            onClick={handleEmailContact}
            className="flex items-center gap-2 hover:text-foreground transition-colors"
            data-testid="button-email"
          >
            <Mail className="w-4 h-4" />
            mattdpeterson@gmail.com
          </button>
        </div>
      </div>
    </section>
  )
}