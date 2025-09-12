import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ExperienceCardProps {
  company: string
  position: string
  startDate: string
  endDate?: string
  location?: string
  description: string
  achievements: string[]
  isCurrentRole?: boolean
}

export function ExperienceCard({
  company,
  position,
  startDate,
  endDate,
  location,
  description,
  achievements,
  isCurrentRole = false
}: ExperienceCardProps) {
  const formatDateRange = () => {
    const end = endDate || 'Present'
    return `${startDate} – ${end}`
  }

  return (
    <Card className="mb-6" data-testid={`card-experience-${company.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{position}</CardTitle>
            <CardDescription className="text-lg font-medium mt-1">
              {company}
              {location && ` • ${location}`}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">
              {formatDateRange()}
            </div>
            {isCurrentRole && (
              <Badge variant="secondary" className="mt-1">
                Current
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        
        {achievements.length > 0 && (
          <div>
            <h4 className="font-medium mb-3">Key Achievements:</h4>
            <ul className="space-y-2">
              {achievements.map((achievement, index) => (
                <li 
                  key={index} 
                  className="flex items-start gap-3 text-sm text-muted-foreground"
                >
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="leading-relaxed">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}