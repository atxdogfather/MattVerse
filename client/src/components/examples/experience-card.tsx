import { ExperienceCard } from '../experience-card'

export default function ExperienceCardExample() {
  return (
    <ExperienceCard
      company="Digital Turbine"
      position="Chief Product Officer"
      startDate="06/19"
      endDate="5/20"
      location="Austin, TX"
      description="Led team directing product development activities responsible for forecasted $130M ARR."
      achievements={[
        "Grew revenue by over 20% in first 8 months",
        "Increased margin by over 25%",
        "Reorganized Product Team from 2 to 7 Product Managers"
      ]}
      isCurrentRole={false}
    />
  )
}