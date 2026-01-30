import { useEffect } from "react"
import { JobTracker } from "@/components/job-tracker"

export default function Jobs() {
  useEffect(() => {
    document.title = "Job Tracker | Matt Peterson"
  }, [])

  return <JobTracker />
}