import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExperienceCard } from "@/components/experience-card"
import { Download, ExternalLink, Award, Users, TrendingUp } from "lucide-react"

//todo: remove mock functionality - replace with real data from backend
const profileData = {
  name: "Matt D. Peterson",
  title: "Software Product Development & Operations Executive",
  subtitle: "Digital Services Delivery & Marketing – Mobile Applications & Data Services",
  phone: "404-218-5174",
  email: "mattdpeterson@gmail.com",
  linkedin: "https://www.linkedin.com/in/mattdpeterson/",
  summary: [
    "Innovative and analytical product development leader offering expertise in the creation and execution of product mission, strategy, and roadmap.",
    "Known for leveraging lean methodologies to deliver high performance, disruptive consumer applications and platforms that support the growth of online and mobile data services for global enterprises and startups.",
    "Own the end-to-end processes for product discovery while partnering with engineering to implement product improvements. Skilled at collaborating cross-functionally to engage stakeholders, ensuring GTM alignment.",
    "A passion for leading, mentoring, and scaling empowered product & engineering teams to reach full potential."
  ]
}

const talents = [
  "Data-Driven Product Development",
  "Human Centered Design", 
  "Team Development & Technical Leadership",
  "Strategic Business Development",
  "Customer Driven Product Design",
  "Lean Methodologies",
  "Mobile Advertising",
  "Product Strategy & Marketing",
  "Fundraising",
  "Mergers & Acquisitions (M&A)",
  "Agile SDLC Improvement",
  "P&L Ownership",
  "Digital Media",
  "Strategic Partnership Development",
  "Public Speaking",
  "Premium Content Delivery"
]

const experiences = [
  {
    company: "AgencyKPI",
    position: "Chief Product Officer", 
    startDate: "2022",
    endDate: undefined,
    location: "Austin, TX",
    description: "Leading product expansion for InsurTech business intelligence platform serving insurance networks, independent agencies and insurers. Platform consolidates data from carriers and agency management systems into interactive dashboards.",
    achievements: [
      "Leading product development for platform serving 100+ carriers and wholesalers",
      "Partnering with the 9 largest management systems on the market",
      "Implementing consolidated platform strategy leveraging Databricks and Sigma for interactive embedded analytics",
      "Driving development of tools reporting up to 70% time-savings on submissions and 95% time-savings in M&A data gathering"
    ]
  },
  {
    company: "Digital Turbine",
    position: "Chief Product Officer",
    startDate: "06/19",
    endDate: "5/20",
    location: "Austin, TX",
    description: "Led team directing product development activities responsible for forecasted $130M ARR.",
    achievements: [
      "Grew revenue by over 20% in first 8 months, while growing margin by over 25%",
      "Reorganized Product Team growing from 2 product owners to 7 Product Managers and TPM's to support Digital Turbines 160 employees",
      "Implemented new Business Intelligence practices resulting in over 400% increase in Revenue within an emerging product line with ARR growing from $1.2M to $5.1M"
    ]
  },
  {
    company: "Everfest",
    position: "Vice President of Product and Operations", 
    startDate: "07/17",
    endDate: "12/18",
    location: "Austin, TX",
    description: "Managed all internal non-sales and marketing activities, including product, design, development, customer support, business intelligence and data acquisition.",
    achievements: [
      "Lead team responsible for multiple partner integrations (TicketMaster, FrontGate Tickets)",
      "Focused corporate strategy to ensure internal and external alignment on goals",
      "Source new employees to fulfill on recent Series A investment promise",
      "Built world's first Festival Ticketing and Loyalty program resulting in new sales greater than $100k in incremental ticket sales per festival"
    ]
  },
  {
    company: "PledgeMusic",
    position: "Vice President Product and Business Intelligence",
    startDate: "06/16", 
    endDate: "7/17",
    location: "Austin, TX / New York, NY",
    description: "Oversee all product integrations between PledgeMusic recent acquisitions, NoiseTrade and Set.fm",
    achievements: [
      "Implement end to end business intelligence platform (Tableau, Redshift, Alooma)",
      "Implement and lead product governance executive review board",
      "Refine all core business models of combined companies"
    ]
  },
  {
    company: "Set.fm",
    position: "Co-Founder & CEO",
    startDate: "11/11",
    endDate: "06/16", 
    location: "Austin, TX",
    description: "Raised $2.4M in capital from Venture and Angels Funds. Led all product and engineering development of multi-platform music recording and storefront services.",
    achievements: [
      "Led team of 12 to create disruptive and well utilized service platform",
      "Created largest high quality premium live concert recording catalog of any public service at the time",
      "Acquired thousands of artists and tens of thousands of consumers",
      "Completed successful acquisition of company by PledgeMusic"
    ]
  },
  {
    company: "Samsung Telecommunications Americas",
    position: "Director, Product Management and Operations: Content & Services",
    startDate: "10/08",
    endDate: "5/11",
    location: "Dallas, TX", 
    description: "Led all product development efforts for US content services for Samsung Telecommunications America.",
    achievements: [
      "Launched Samsung Media Hub mobile video service from scratch in 6 Months",
      "Closed Contracts with 6 major movie and tv studios",
      "Ensured service acceptance by every major carrier in the US",
      "Deployed best in class mobile storefront platform and client"
    ]
  }
]

const achievements = [
  {
    title: "United States Patent 7016978",
    description: "Instant messaging architecture and system for interoperability and presence management",
    icon: Award
  },
  {
    title: "Set.fm Austin Chamber Award",
    description: "Hottest Growth Stage Startup in Austin 2015",
    icon: TrendingUp
  },
  {
    title: "CES 2011 Panel Speaker",
    description: "Muve Music from Cricket: The Business Model",
    icon: Users
  }
]

export default function Resume() {
  const handleDownload = () => {
    console.log('Download resume PDF triggered')
    // TODO: Implement PDF generation and download
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">{profileData.name}</h1>
        <h2 className="text-xl font-semibold text-primary mb-2">{profileData.title}</h2>
        <p className="text-muted-foreground mb-6">{profileData.subtitle}</p>
        
        <div className="flex justify-center gap-6 text-sm text-muted-foreground mb-6">
          <span>{profileData.phone}</span>
          <span>•</span>
          <span>{profileData.email}</span>
          <span>•</span>
          <a 
            href={profileData.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline flex items-center gap-1"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        
        <Button onClick={handleDownload} data-testid="button-download-pdf" className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      {/* Executive Summary */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {profileData.summary.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Talents & Attributes */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Talents & Attributes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {talents.map((talent, index) => (
              <Badge 
                key={index} 
                variant="secondary"
                className="text-xs"
              >
                {talent}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Professional Experience */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Professional Experience</h2>
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={index}
            company={exp.company}
            position={exp.position}
            startDate={exp.startDate}
            endDate={exp.endDate}
            location={exp.location}
            description={exp.description}
            achievements={exp.achievements}
          />
        ))}
      </div>

      {/* Other Achievements */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Other Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <achievement.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader>
          <CardTitle>Education</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <h4 className="font-medium">Georgia State University</h4>
            <p className="text-muted-foreground">BBA: Marketing (Product Development Focus) • 1996</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}