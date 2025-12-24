import { 
  Briefcase, 
  FileText, 
  Home, 
  MessageSquare, 
  PlusCircle, 
  Settings,
  User,
  Calendar,
  Shield,
  LogOut
} from "lucide-react"
import { Link, useLocation } from "wouter"
import { useQuery } from "@tanstack/react-query"
import { queryClient, apiRequest } from "@/lib/queryClient"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

interface AdminSession {
  isAdmin: boolean
  email?: string
}

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Resume",
    url: "/resume",
    icon: User,
  },
  {
    title: "Portfolio",
    url: "/portfolio",
    icon: Briefcase,
  },
  {
    title: "Blog",
    url: "/blog",
    icon: FileText,
  },
  {
    title: "Chat with Matt",
    url: "/chat",
    icon: MessageSquare,
  },
]

const adminItems = [
  {
    title: "Job Tracker",
    url: "/admin/jobs",
    icon: Calendar,
  },
  {
    title: "Content Manager",
    url: "/admin/content",
    icon: PlusCircle,
  },
  {
    title: "Settings",
    url: "/admin/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const [location, setLocation] = useLocation()
  
  // Fetch admin session status - always refetch, don't use stale cache
  const { data: adminSession } = useQuery<AdminSession>({
    queryKey: ['/api/admin/session'],
    staleTime: 0, // Always consider stale so invalidation triggers refetch
    gcTime: 0, // Don't cache results
  })

  const handleLogout = async () => {
    try {
      await apiRequest('POST', '/api/admin/logout', {})
      // Wait for the query to refetch before redirecting
      await queryClient.invalidateQueries({ queryKey: ['/api/admin/session'] })
      await queryClient.refetchQueries({ queryKey: ['/api/admin/session'] })
      setLocation('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Portfolio</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        {adminSession?.isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      isActive={location === item.url}
                      data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}
                    >
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            {adminSession?.isAdmin ? (
              <SidebarMenuButton 
                onClick={handleLogout}
                data-testid="button-admin-logout"
              >
                <LogOut />
                <span>Admin Logout</span>
              </SidebarMenuButton>
            ) : (
              <SidebarMenuButton 
                asChild
                isActive={location === "/admin/login"}
                data-testid="link-admin-login"
              >
                <Link href="/admin/login">
                  <Shield />
                  <span>Admin Login</span>
                </Link>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}