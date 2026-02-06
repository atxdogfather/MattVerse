import { useQuery } from "@tanstack/react-query"
import { useLocation } from "wouter"
import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

interface AdminSession {
  isAdmin: boolean
  email?: string
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation()

  const { data: adminSession, isLoading } = useQuery<AdminSession>({
    queryKey: ['/api/admin/session'],
    staleTime: 0,
    gcTime: 0,
  })

  useEffect(() => {
    if (!isLoading && !adminSession?.isAdmin) {
      setLocation("/admin/login")
    }
  }, [isLoading, adminSession, setLocation])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card>
          <CardContent className="flex items-center gap-3 p-6">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Verifying access...</span>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!adminSession?.isAdmin) {
    return null
  }

  return <>{children}</>
}
