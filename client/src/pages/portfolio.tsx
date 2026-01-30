import { useEffect } from "react"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Users, DollarSign } from "lucide-react"

//todo: remove mock functionality - replace with real data from backend
const portfolioStats = [
  {
    label: "Total ARR Managed",
    value: "$130M+",
    icon: DollarSign,
    description: "At Digital Turbine"
  },
  {
    label: "Capital Raised",
    value: "$2.4M",
    icon: TrendingUp, 
    description: "For Set.fm startup"
  },
  {
    label: "Team Size Led",
    value: "160+",
    icon: Users,
    description: "Across multiple organizations"
  }
]

const detailedProjects = [
  {
    title: "AgencyKPI InsurTech Platform",
    company: "AgencyKPI",
    period: "2022-Present",
    description: "Leading product expansion for business intelligence platform that serves insurance networks, independent agencies and insurers, consolidating data from carriers and agency management systems.",
    impact: [
      "Built platform serving 100+ carriers and wholesalers",
      "Partnered with 9 largest management systems on the market",
      "Implemented Databricks and Sigma for interactive embedded analytics",
      "Achieved up to 70% time-savings on submissions and 95% on M&A data gathering"
    ],
    technologies: ["Business Intelligence", "Data Analytics", "Databricks", "Sigma", "InsurTech"],
    link: "https://www.agencykpi.com"
  },
  {
    title: "Samsung Media Hub Launch",
    company: "Samsung",
    period: "2010-2011",
    description: "Led the complete product development and launch of Samsung's mobile video service from concept to market in just 6 months.",
    impact: [
      "Secured contracts with 6 major movie and TV studios",
      "Achieved acceptance by every major US carrier",
      "Deployed industry-leading mobile storefront platform"
    ],
    technologies: ["Mobile Video", "Content Distribution", "Carrier Integration"],
    link: "https://www.example.com/samsung-case-study"
  },
  {
    title: "Festival Ticketing Platform",
    company: "Everfest", 
    period: "2017-2018",
    description: "Built the world's first integrated Festival Ticketing and Loyalty program, creating new revenue streams for festival partners.",
    impact: [
      "Generated $100k+ incremental ticket sales per festival",
      "Integrated with TicketMaster and FrontGate systems",
      "Created comprehensive loyalty and rewards system"
    ],
    technologies: ["Ticketing Systems", "Loyalty Programs", "Partner APIs"],
    link: "https://www.example.com/everfest-case-study"
  },
  {
    title: "Live Music Recording Platform",
    company: "Set.fm",
    period: "2011-2016", 
    description: "Co-founded and built the largest premium live concert recording catalog, serving thousands of artists and consumers.",
    impact: [
      "Raised $2.4M from VCs and angel investors",
      "Built team of 12 across product and engineering",
      "Successfully acquired by PledgeMusic"
    ],
    technologies: ["Audio Processing", "Digital Distribution", "Artist Platforms"],
    link: "https://www.example.com/setfm-case-study"
  }
]

export default function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio | Matt Peterson"
  }, [])

  const handleViewProject = (link: string) => {
    console.log(`Viewing project: ${link}`)
    // TODO: Navigate to detailed case study or external link
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Portfolio & Case Studies</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          A comprehensive look at the products and platforms I've built, 
          the teams I've led, and the business impact achieved across different industries.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {portfolioStats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="font-medium mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Portfolio Grid */}
      <PortfolioGrid />

      {/* Detailed Case Studies */}
      <section className="mt-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Case Studies</h2>
          <p className="text-muted-foreground">
            Deep dives into key projects and their business impact
          </p>
        </div>

        <div className="space-y-8">
          {detailedProjects.map((project, index) => (
            <Card key={index} className="hover-elevate transition-all duration-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="font-medium">{project.company}</span>
                      <span>•</span>
                      <span>{project.period}</span>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewProject(project.link)}
                    className="gap-2"
                    data-testid={`button-view-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Business Impact</h4>
                    <ul className="space-y-2">
                      {project.impact.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mt-16 text-center bg-muted/30 rounded-lg p-8">
        <h3 className="text-2xl font-bold mb-4">Interested in Learning More?</h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          I'm always happy to discuss these projects in detail, share lessons learned, 
          and explore how similar approaches might apply to your challenges.
        </p>
        <div className="flex justify-center gap-4">
          <Button className="gap-2">
            Schedule a Call
          </Button>
          <Button variant="outline">
            Download Portfolio PDF
          </Button>
        </div>
      </section>
    </div>
  )
}