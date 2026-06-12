import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

interface PortfolioItem {
  company: string
  role: string
  period: string
  description: string
  achievements: string[]
  metrics?: string
  link?: string
}

const portfolioData: PortfolioItem[] = [
  {
    company: "ReSource Pro",
    role: "Senior Director, Data Services",
    period: "2026 – Present",
    description: "Building a net-new data services business unit inside a market-leading insurance operations provider — from strategy and platform architecture through AI governance and go-to-market.",
    achievements: [
      "Flagship data product from concept to CEO-approved GTM in under 90 days",
      "Authored corporate data strategy adopted at CEO level across four service lines",
      "Designed AI governance framework mapped to NIST AI RMF and ISO/IEC 42001"
    ],
    metrics: "90-day launch",
    link: "https://www.resourcepro.com"
  },
  {
    company: "AgencyKPI",
    role: "Chief Operating & Product Officer",
    period: "2022 – 2026",
    description: "Led 38-person SaaS organization across Product, Engineering, Operations, Finance, and CS. Full P&L ownership. Tenure ended with strategic acquisition of team and platform assets by ReSource Pro.",
    achievements: [
      "Reduced monthly burn 56% ($338k → $150k) while extending runway",
      "Platform serving 100+ carriers with up to 70% time-savings on submissions",
      "Expanded TAM 4× through new multi-product strategy"
    ],
    metrics: "Acquired 2026",
    link: "https://www.agencykpi.com"
  },
  {
    company: "Digital Turbine",
    role: "Chief Product Officer",
    period: "06/19 – 05/20",
    description: "Led product development for $130M ARR public company (NASDAQ: APPS), building out the product management function and establishing strategic frameworks for post-tenure growth.",
    achievements: [
      "Grew revenue 10% and improved margins 15% within first 8 months",
      "Scaled emerging product line ARR from $1.2M to $5.1M (425% growth)",
      "Built product management function from 2 to 7 professionals"
    ],
    metrics: "$130M ARR"
  },
  {
    company: "Everfest",
    role: "Vice President of Product and Operations",
    period: "07/17 – 12/18",
    description: "Led all product, engineering, design, customer support, and data acquisition for the world's largest festival information platform.",
    achievements: [
      "Built world's first Festival Ticketing and Loyalty program",
      "Generated $100k+ in incremental ticket sales per festival partner",
      "Led partner integrations with TicketMaster and FrontGate Tickets"
    ]
  },
  {
    company: "Set.fm",
    role: "Co-Founder & CEO",
    period: "11/11 – 06/16",
    description: "Founded and led the largest premium live concert recording catalog of any public service. Raised venture capital and grew to a successful acquisition by PledgeMusic in 2016.",
    achievements: [
      "Raised $2.4M in seed and Series A funding",
      "Built team of 15 across product and engineering",
      "Negotiated and executed successful acquisition by PledgeMusic"
    ],
    metrics: "$2.4M Raised"
  }
]

export function PortfolioGrid() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A track record of building and scaling products, platforms, and teams that drive measurable business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.map((item) => (
            <Card
              key={item.company}
              className="hover-elevate transition-all duration-200"
              data-testid={`card-portfolio-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CardHeader>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <div>
                    <CardTitle className="text-lg">{item.company}</CardTitle>
                    <CardDescription className="font-medium">{item.role}</CardDescription>
                  </div>
                  {item.metrics && (
                    <Badge variant="secondary" className="text-xs shrink-0">
                      {item.metrics}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{item.period}</p>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="space-y-2 mb-4">
                  {item.achievements.slice(0, 3).map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span className="text-muted-foreground leading-relaxed">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>

                {item.link ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(item.link, '_blank')}
                    className="w-full gap-2"
                    data-testid={`button-view-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Visit Site
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open('/resume', '_self')}
                    className="w-full gap-2"
                    data-testid={`button-view-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    View on Resume
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
