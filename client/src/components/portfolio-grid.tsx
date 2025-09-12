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
  logoUrl?: string
}

//todo: remove mock functionality - replace with real data from backend
const portfolioData: PortfolioItem[] = [
  {
    company: "AgencyKPI",
    role: "Chief Product Officer",
    period: "2022 – Present",
    description: "Leading product expansion for InsurTech business intelligence platform serving insurance networks and agencies. Platform consolidates data from carriers into interactive dashboards.",
    achievements: [
      "Leading product development for platform serving 100+ carriers",
      "Partnering with 9 largest management systems on market",
      "Implementing consolidated platform strategy with Databricks and Sigma",
      "Driving tools with up to 70% time-savings on submissions"
    ],
    metrics: "$19.5M Funded"
  },
  {
    company: "Digital Turbine",
    role: "Chief Product Officer",
    period: "06/19 – 5/20",
    description: "Led team directing product development activities responsible for forecasted $130M ARR.",
    achievements: [
      "Grew revenue by over 20% in first 8 months",
      "Increased margin by over 25%",
      "Reorganized Product Team from 2 to 7 Product Managers",
      "400% increase in Revenue within emerging product line ($1.2M to $5.1M ARR)"
    ],
    metrics: "$130M ARR"
  },
  {
    company: "Everfest",
    role: "Vice President of Product and Operations",
    period: "07/17 – 12/18",
    description: "Managed all internal non-sales and marketing activities for the world's largest festival information platform.",
    achievements: [
      "Built world's first Festival Ticketing and Loyalty program",
      "Generated over $100k in incremental ticket sales per festival",
      "Led multiple partner integrations (TicketMaster, FrontGate Tickets)",
      "Focused corporate strategy alignment"
    ]
  },
  {
    company: "Set.fm",
    role: "Co-Founder & CEO",
    period: "11/11 – 06/16",
    description: "Created the largest high quality premium live concert recording catalog of any public service.",
    achievements: [
      "Raised $2.4M in capital from Venture and Angels Funds",
      "Led team of 12 across multi-platform development",
      "Executed Major Label deals and channel contracts",
      "Completed successful acquisition by PledgeMusic"
    ],
    metrics: "$2.4M Raised"
  },
  {
    company: "Samsung",
    role: "Director, Product Management and Operations",
    period: "10/08 – 5/11",
    description: "Led all product development efforts for US content services for Samsung Telecommunications America.",
    achievements: [
      "Launched Samsung Media Hub mobile video service in 6 months",
      "Closed contracts with 6 major movie and TV studios",
      "Ensured service acceptance by every major US carrier",
      "Deployed best-in-class mobile storefront platform"
    ]
  }
]

export function PortfolioGrid() {
  const handleViewMore = (company: string) => {
    console.log(`View more details for ${company}`)
    // TODO: Navigate to detailed case study page
  }

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A track record of building and scaling innovative products that drive significant business growth.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.map((item, index) => (
            <Card 
              key={item.company} 
              className="hover-elevate transition-all duration-200"
              data-testid={`card-portfolio-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <CardTitle className="text-lg">{item.company}</CardTitle>
                    <CardDescription className="font-medium">{item.role}</CardDescription>
                  </div>
                  {item.metrics && (
                    <Badge variant="secondary" className="text-xs">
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
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewMore(item.company)}
                  className="w-full gap-2"
                  data-testid={`button-view-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  View Details
                  <ExternalLink className="w-3 h-3" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}