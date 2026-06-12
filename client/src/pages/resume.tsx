import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, ExternalLink, Award, Briefcase, Target, Brain, DollarSign } from "lucide-react"

const profileData = {
  name: "Matthew D Peterson",
  title: "Product-Led Operations Executive | COO · CPO · Chief Data & AI Officer",
  phone: "404-218-5174",
  email: "mattdpeterson@gmail.com",
  linkedin: "https://www.linkedin.com/in/mattdpeterson/",
  summary: "Builds operational, product, and data foundations that compound. Digital Turbine grew 23× ($350M → $8B market cap) in the 12 months after departure; guided AgencyKPI from early stage through strategic acquisition of its team and platform assets by ReSource Pro; now building an AI-native data services business inside a market-leading insurance operations firm. Creates clarity of context that aligns teams on the what, why, and how of execution."
}

const coreStrengths = [
  {
    title: "Operational Efficiency",
    description: "Transforms growth-stage environments into high-performing engines by bridging product strategy with operational discipline, reducing complexity while increasing velocity.",
    icon: Target
  },
  {
    title: "Financial Stewardship",
    description: "Strategic leader with full P&L ownership. Navigates complex financing and down-rounds with radical transparency, ensuring stakeholders have a clear, data-backed view of risk.",
    icon: DollarSign
  },
  {
    title: "AI & Data Strategy",
    description: "Builds people and systems in parallel. Designs governed knowledge management ecosystems that feed enterprise AI, and AI governance frameworks (NIST AI RMF, ISO/IEC 42001) that make adoption auditable and safe.",
    icon: Brain
  }
]

const experiences = [
  {
    company: "ReSource Pro",
    position: "Senior Director, Data Services (Business Unit Lead)",
    startDate: "March 2026",
    endDate: undefined,
    location: "Remote",
    description: "Recruited following the AgencyKPI transaction to conceive and build a new data services business line for a market-leading insurance operations provider. Own strategy, product portfolio, platform architecture, AI governance, and go-to-market for the unit.",
    sections: [
      {
        title: null,
        achievements: [
          "Authored the corporate data strategy adopted at CEO level, repositioning four standalone service offerings as a single compounding, federated data asset—resetting data rights, pricing architecture, and sales narrative across the portfolio.",
          "Took the flagship data product from concept to approved technical design, CEO-approved scope, and field-ready go-to-market in under 90 days, activating the company's existing client-executive channel as first-wave sellers.",
          "Designed a vendor-neutral, composable data platform reference architecture—validated across the major cloud data ecosystems—with tenant isolation, lineage-on-by-default, and explicit substitution patterns as first principles.",
          "Built an AI governance and compliance architecture mapped to emerging insurance AI regulation, NIST AI RMF, and ISO/IEC 42001, including an automated agent-based review system that enforces AI risk tiers across the product lifecycle.",
          "Established a governed knowledge management system—canonical terminology, temporal drift detection, review workflows—as the substrate for AI-assisted strategy, engineering, and GTM execution, compressing months of cross-functional alignment into weeks.",
          "Converted acquisition-diligence findings and 13 executive customer interviews into a validated market-entry strategy and product portfolio spanning 10 client outcomes and 5 foundation services."
        ]
      }
    ]
  },
  {
    company: "AgencyKPI",
    position: "Chief Operating & Product Officer",
    promotedFrom: "Chief Product Officer",
    startDate: "February 2022",
    endDate: "March 2026",
    location: "Remote",
    description: "Led 38-person SaaS organization spanning Product, Engineering, Operations, Finance, Customer Success, and RevOps. Full P&L ownership, board reporting, budgeting, and strategic planning. Tenure culminated in the strategic acquisition of the team and platform assets by ReSource Pro (March 2026).",
    sections: [
      {
        title: "Operational Leadership (COO Scope)",
        achievements: [
          "Reduced monthly burn 56% (from $338k → $150k) through revenue growth, unit economics optimization, and headcount restructuring—establishing a conservative, multi-year runway.",
          "Instituted company-wide OKR framework, forecasting discipline, budget governance, and cross-functional operating rhythms.",
          "Built leadership team across Product, Engineering, CS, and Operations via formal coaching and structured development frameworks.",
          "Led strategic valuation reset and financial restructuring following 2022 market correction, preserving investor support and runway."
        ]
      },
      {
        title: "Product & Technology Leadership (CPO Scope)",
        achievements: [
          "Modernized platform architecture, reducing time-to-value for new products from 18 months → 4 weeks.",
          "Designed and implemented centralized Knowledge Management ecosystem serving as the foundation for enterprise AI adoption—cutting engineering costs 40% while accelerating delivery velocity.",
          "Expanded TAM 4× through a new multi-product strategy targeting previously unserved segments.",
          "Built scalable product management practice, establishing requirements quality standards, roadmap governance, and customer alignment processes."
        ]
      }
    ]
  },
  {
    company: "Independent Consulting & Advisory",
    position: "Strategic Advisor",
    startDate: "May 2020",
    endDate: "January 2022",
    location: "Remote",
    description: null,
    sections: [
      {
        title: null,
        achievements: [
          "Consulting Chief Product Officer, iTutor.com (June 2021 - November 2021): Led Pre-Series A turnaround of ed-tech firm, establishing product leadership and a 'North Star' strategy that codified the company's context, aligning a fragmented team around a single, clear operational plan. Contributed to successful fundraising round.",
          "Strategic advisory to early and growth-stage technology companies on product strategy, operational transformation, and remote-work organizational models during industry-wide transition."
        ]
      }
    ]
  },
  {
    company: "Digital Turbine",
    ticker: "NASDAQ: APPS",
    position: "Chief Product Officer",
    startDate: "June 2019",
    endDate: "May 2020",
    location: "Austin, TX",
    description: "Led product development for $130M ARR public company, building product management function from 2 to 7 professionals. Established product infrastructure and strategic frameworks that positioned the company for explosive post-tenure growth—market capitalization grew from $350M to $8B within 12 months of departure.",
    sections: [
      {
        title: null,
        achievements: [
          "Identified and operationalized emerging product line through new BI framework, scaling ARR from $1.2M to $5.1M (425% growth)—this line became a cornerstone of subsequent company expansion.",
          "Drove 10% revenue growth and 15% operating margin improvement within first 8 months through enhanced product discipline and GTM execution."
        ]
      }
    ]
  },
  {
    company: "Everfest",
    position: "Vice President of Product and Operations",
    startDate: "July 2017",
    endDate: "December 2018",
    location: "Austin, TX",
    description: "Led all product, engineering, design, customer support, business intelligence, and data acquisition for festival discovery and ticketing platform.",
    sections: [
      {
        title: null,
        achievements: [
          "Built first-of-its-kind festival ticketing and loyalty program, generating $100k+ incremental ticket sales per festival partner.",
          "Established product development process and strategic framework ensuring internal and external alignment on company priorities.",
          "Managed cross-functional operations spanning product development through customer support and data acquisition."
        ]
      }
    ]
  },
  {
    company: "PledgeMusic",
    position: "VP, Product & Business Intelligence",
    startDate: "June 2016",
    endDate: "July 2017",
    location: "Austin, TX & New York, NY",
    description: "Oversaw product integration following acquisitions of NoiseTrade and Set.fm, establishing unified product strategy across combined platforms.",
    sections: [
      {
        title: null,
        achievements: [
          "Implemented end-to-end business intelligence platform (Tableau, Redshift, Alooma) providing first comprehensive analytics across merged companies; established product governance and executive review processes across three integrated platforms."
        ]
      }
    ]
  },
  {
    company: "Set.fm",
    position: "Co-Founder & Chief Executive Officer",
    startDate: "November 2011",
    endDate: "June 2016",
    location: "Austin, TX",
    description: "Founded and led multi-platform music recording and storefront service. Built team of 15 creating disruptive live concert recording platform. Successfully acquired by PledgeMusic in 2016.",
    sections: [
      {
        title: null,
        achievements: [
          "Raised $2.4M in seed and Series A funding, managing all investor relations and board communications.",
          "Led all product development of multi-platform recording and distribution services, executing channel partnerships including major label agreements; negotiated successful acquisition by PledgeMusic, transitioning to product leadership role."
        ]
      }
    ]
  }
]

const previousRoles = [
  {
    company: "Saffron Digital",
    position: "Senior Vice President, Americas Region",
    year: "2011",
    description: "Led Americas P&L and global product development of digital media ecosystems including Beats Music."
  },
  {
    company: "Samsung Telecommunications America",
    position: "Director, Product Management & Operations",
    years: "2008-2011",
    description: "Directed US content services product development; launched Samsung Media Hub from concept to market in 6 months."
  }
]

const additionalExperience = "Additional 12+ years in product development and technical leadership, including US Patent 7016978 (instant messaging architecture for interoperability and presence management)."

export default function Resume() {
  useEffect(() => {
    document.title = "Resume | Matt Peterson"
  }, [])

  const handleDownload = () => {
    window.open('/matthew-peterson-resume.pdf', '_blank')
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8" data-testid="resume-page">
      {/* Header */}
      <div className="text-center mb-12" data-testid="section-header">
        <h1 className="text-4xl font-bold mb-3" data-testid="text-name">{profileData.name}</h1>
        <h2 className="text-xl font-semibold text-primary mb-4" data-testid="text-title">{profileData.title}</h2>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mb-6" data-testid="contact-info">
          <span data-testid="text-phone">{profileData.phone}</span>
          <span className="hidden sm:inline">•</span>
          <a href={`mailto:${profileData.email}`} className="hover:text-primary" data-testid="link-email">
            {profileData.email}
          </a>
          <span className="hidden sm:inline">•</span>
          <a 
            href={profileData.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline flex items-center gap-1"
            data-testid="link-linkedin"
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
      <Card className="mb-8" data-testid="section-executive-summary">
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed text-lg" data-testid="text-summary">
            {profileData.summary}
          </p>
        </CardContent>
      </Card>

      {/* Core Strengths */}
      <Card className="mb-8" data-testid="section-core-strengths">
        <CardHeader>
          <CardTitle>Core Strengths</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {coreStrengths.map((strength, index) => (
              <div key={index} className="flex flex-col gap-3" data-testid={`strength-${index}`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <strength.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold" data-testid={`text-strength-title-${index}`}>{strength.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-strength-desc-${index}`}>
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Professional Experience */}
      <div className="mb-8" data-testid="section-professional-experience">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-primary" />
          Professional Experience
        </h2>
        
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} data-testid={`experience-${exp.company.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2 flex-wrap" data-testid={`text-company-${index}`}>
                      {exp.company}
                      {exp.ticker && (
                        <Badge variant="outline" className="text-xs font-normal" data-testid={`badge-ticker-${index}`}>
                          {exp.ticker}
                        </Badge>
                      )}
                    </CardTitle>
                    <p className="text-primary font-medium mt-1" data-testid={`text-position-${index}`}>
                      {exp.position}
                      {exp.promotedFrom && (
                        <span className="text-muted-foreground font-normal text-sm">
                          {" "}(promoted from {exp.promotedFrom})
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground text-left sm:text-right">
                    <div data-testid={`text-dates-${index}`}>{exp.startDate} - {exp.endDate || "Present"}</div>
                    <div data-testid={`text-location-${index}`}>{exp.location}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {exp.description && (
                  <p className="text-muted-foreground mb-4" data-testid={`text-description-${index}`}>
                    {exp.description}
                  </p>
                )}
                
                {exp.sections.map((section, sIndex) => (
                  <div key={sIndex} className={sIndex > 0 ? "mt-4" : ""}>
                    {section.title && (
                      <h5 className="font-medium text-sm text-primary mb-2">{section.title}</h5>
                    )}
                    <ul className="space-y-2">
                      {section.achievements.map((achievement, aIndex) => (
                        <li key={aIndex} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Previous Leadership Roles */}
      <Card className="mb-8" data-testid="section-previous-roles">
        <CardHeader>
          <CardTitle>Previous Product Leadership Roles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {previousRoles.map((role, index) => (
              <div key={index} className="border-l-2 border-primary/20 pl-4" data-testid={`previous-role-${role.company.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h4 className="font-medium" data-testid={`text-previous-role-${index}`}>{role.company} — {role.position}</h4>
                  <span className="text-sm text-muted-foreground">{role.year || role.years}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 pt-4 border-t" data-testid="text-additional-experience">
            {additionalExperience}
          </p>
        </CardContent>
      </Card>

      {/* Patent */}
      <Card className="mb-8" data-testid="section-patent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Patent
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <h4 className="font-medium" data-testid="text-patent-number">US Patent 7016978</h4>
            <p className="text-muted-foreground" data-testid="text-patent-description">
              Instant messaging architecture and system for interoperability and presence management
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card data-testid="section-education">
        <CardHeader>
          <CardTitle>Education</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <h4 className="font-medium" data-testid="text-school">Georgia State University</h4>
            <p className="text-muted-foreground" data-testid="text-degree">BBA - Marketing • 1996</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
