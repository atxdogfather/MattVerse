import { useEffect } from "react"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, Users, DollarSign, Zap } from "lucide-react"

const portfolioStats = [
  {
    label: "Total ARR Managed",
    value: "$130M+",
    icon: DollarSign,
    description: "At Digital Turbine"
  },
  {
    label: "Burn Reduced",
    value: "56%",
    icon: TrendingUp,
    description: "$338k → $150k/mo at AgencyKPI"
  },
  {
    label: "Team Size Led",
    value: "160+",
    icon: Users,
    description: "Across multiple organizations"
  },
  {
    label: "Concept to Market",
    value: "90 days",
    icon: Zap,
    description: "Flagship data product at ReSource Pro"
  }
]

const detailedProjects = [
  {
    title: "Data Services Business Unit",
    company: "ReSource Pro",
    period: "2026–Present",
    description: "Recruited following the AgencyKPI acquisition to conceive and build a net-new data services business line inside a market-leading insurance operations provider. Own strategy, product portfolio, platform architecture, AI governance, and go-to-market.",
    impact: [
      "Took flagship data product from concept to CEO-approved scope and field-ready GTM in under 90 days",
      "Authored corporate data strategy adopted at CEO level, repositioning four standalone offerings as a single federated data asset",
      "Designed vendor-neutral, composable data platform architecture with tenant isolation and lineage-on-by-default",
      "Built AI governance framework mapped to NIST AI RMF and ISO/IEC 42001, including automated agent-based risk tier enforcement",
      "Converted 13 executive customer interviews into validated market-entry strategy spanning 10 client outcomes and 5 foundation services"
    ],
    technologies: ["Data Platform Architecture", "AI Governance", "NIST AI RMF", "ISO/IEC 42001", "Knowledge Management", "InsurTech"],
    link: "https://www.resourcepro.com"
  },
  {
    title: "AgencyKPI InsurTech Platform",
    company: "AgencyKPI",
    period: "2022–2026",
    description: "Led product and operations for an InsurTech data platform serving insurance networks, independent agencies, and carriers — consolidating data across carriers and agency management systems. Tenure culminated in the strategic acquisition of the team and platform assets by ReSource Pro.",
    impact: [
      "Built platform serving 100+ carriers and wholesalers",
      "Partnered with 9 of the largest agency management systems on the market",
      "Implemented Databricks and Sigma for interactive embedded analytics",
      "Achieved up to 70% time-savings on submissions and 95% on M&A data gathering",
      "Expanded TAM 4× through new multi-product strategy targeting previously unserved segments",
      "Strategic acquisition by ReSource Pro (March 2026)"
    ],
    technologies: ["Business Intelligence", "Data Analytics", "Databricks", "Sigma", "InsurTech", "SaaS"],
    link: "https://www.agencykpi.com"
  },
  {
    title: "Live Music Recording Platform",
    company: "Set.fm",
    period: "2011–2016",
    description: "Co-founded and built the largest premium live concert recording catalog, serving thousands of artists and consumers. Raised venture capital and grew the business to a successful acquisition by PledgeMusic in 2016.",
    impact: [
      "Raised $2.4M in seed and Series A funding",
      "Built team of 15 across product and engineering",
      "Executed major label channel partnerships",
      "Successfully acquired by PledgeMusic"
    ],
    technologies: ["Audio Processing", "Digital Distribution", "Artist Platforms", "Mobile"],
    link: null
  },
  {
    title: "Samsung Media Hub",
    company: "Samsung",
    period: "2010–2011",
    description: "Led the complete product development and launch of Samsung's mobile video service from concept to market in just 6 months — securing studio content deals and carrier acceptance across the US.",
    impact: [
      "Secured contracts with 6 major movie and TV studios",
      "Achieved acceptance by every major US carrier",
      "Delivered concept to market in 6 months"
    ],
    technologies: ["Mobile Video", "Content Distribution", "Carrier Integration"],
    link: null
  },
  {
    title: "Festival Ticketing & Loyalty Platform",
    company: "Everfest",
    period: "2017–2018",
    description: "Built the world's first integrated festival ticketing and loyalty program, creating new incremental revenue streams for festival partners while deeply integrating with existing ticketing infrastructure.",
    impact: [
      "Generated $100k+ incremental ticket sales per festival partner",
      "Integrated with TicketMaster and FrontGate systems",
      "Created comprehensive loyalty and rewards system"
    ],
    technologies: ["Ticketing Systems", "Loyalty Programs", "Partner APIs"],
    link: null
  }
]

export default function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio | Matt Peterson"
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Portfolio & Case Studies</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          A look at the products and platforms I've built, the teams I've led, 
          and the business impact achieved across different industries.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {portfolioStats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="font-medium mb-1 text-sm">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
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
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div>
                    <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="font-medium">{project.company}</span>
                      <span>•</span>
                      <span>{project.period}</span>
                    </div>
                  </div>
                  {project.link && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(project.link!, '_blank')}
                      className="gap-2"
                      data-testid={`button-view-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      View Site
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  )}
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
                    <h4 className="font-medium mb-3">Technologies & Domains</h4>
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
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild className="gap-2">
            <a href="mailto:mattdpeterson@gmail.com">Get in Touch</a>
          </Button>
          <Button variant="outline" asChild className="gap-2">
            <a href="/matthew-peterson-resume.pdf" target="_blank" rel="noopener noreferrer">
              Download Resume PDF
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
