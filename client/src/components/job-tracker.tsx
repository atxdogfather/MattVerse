import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { CalendarDays, Plus, ExternalLink, Phone, Mail } from "lucide-react"

interface JobApplication {
  id: string
  company: string
  position: string
  status: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'declined'
  applicationDate: string
  followUpDate?: string
  notes?: string
  jobUrl?: string
  salary?: string
  contactPerson?: string
  contactEmail?: string
}

const statusColors = {
  applied: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
  screening: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  interview: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
  offer: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  declined: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
}

//todo: remove mock functionality - replace with real data from backend
const mockApplications: JobApplication[] = [
  {
    id: '1',
    company: 'TechCorp Inc.',
    position: 'Senior Product Manager',
    status: 'interview',
    applicationDate: '2025-01-10',
    followUpDate: '2025-01-15',
    notes: 'Really excited about this opportunity. Team seems great.',
    jobUrl: 'https://example.com/job/1',
    salary: '$140k-160k',
    contactPerson: 'Sarah Johnson',
    contactEmail: 'sarah@techcorp.com'
  },
  {
    id: '2',
    company: 'Startup Dynamics',
    position: 'VP of Product',
    status: 'screening',
    applicationDate: '2025-01-08',
    notes: 'Early stage startup, equity heavy compensation.',
    salary: '$120k + equity'
  },
  {
    id: '3',
    company: 'Enterprise Solutions',
    position: 'Chief Product Officer',
    status: 'applied',
    applicationDate: '2025-01-05',
    jobUrl: 'https://example.com/job/3',
    salary: '$180k-220k'
  }
]

export function JobTracker() {
  const [applications, setApplications] = useState<JobApplication[]>(mockApplications)
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newApplication, setNewApplication] = useState<Partial<JobApplication>>({
    status: 'applied'
  })

  const handleAddApplication = () => {
    if (!newApplication.company || !newApplication.position) return

    const application: JobApplication = {
      id: Date.now().toString(),
      company: newApplication.company,
      position: newApplication.position,
      status: newApplication.status as JobApplication['status'],
      applicationDate: newApplication.applicationDate || new Date().toISOString().split('T')[0],
      followUpDate: newApplication.followUpDate,
      notes: newApplication.notes,
      jobUrl: newApplication.jobUrl,
      salary: newApplication.salary,
      contactPerson: newApplication.contactPerson,
      contactEmail: newApplication.contactEmail
    }

    setApplications(prev => [application, ...prev])
    setNewApplication({ status: 'applied' })
    setIsAddingNew(false)
    console.log('Added new job application:', application)
  }

  const handleStatusChange = (id: string, newStatus: JobApplication['status']) => {
    setApplications(prev => 
      prev.map(app => 
        app.id === id ? { ...app, status: newStatus } : app
      )
    )
    console.log(`Status changed for ${id}: ${newStatus}`)
  }

  const getStatusBadge = (status: JobApplication['status']) => {
    return (
      <Badge 
        variant="secondary" 
        className={`${statusColors[status]} text-xs font-medium`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Job Application Tracker</h1>
          <p className="text-muted-foreground">
            Track and manage your job applications and interview pipeline
          </p>
        </div>
        
        <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-application" className="gap-2">
              <Plus className="w-4 h-4" />
              Add Application
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Application</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={newApplication.company || ''}
                  onChange={(e) => setNewApplication(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Company name"
                  data-testid="input-company"
                />
              </div>
              
              <div>
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  value={newApplication.position || ''}
                  onChange={(e) => setNewApplication(prev => ({ ...prev, position: e.target.value }))}
                  placeholder="Job title"
                  data-testid="input-position"
                />
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={newApplication.status} 
                  onValueChange={(value) => setNewApplication(prev => ({ ...prev, status: value as JobApplication['status'] }))}
                >
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="applied">Applied</SelectItem>
                    <SelectItem value="screening">Screening</SelectItem>
                    <SelectItem value="interview">Interview</SelectItem>
                    <SelectItem value="offer">Offer</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="declined">Declined</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="salary">Salary Range</Label>
                <Input
                  id="salary"
                  value={newApplication.salary || ''}
                  onChange={(e) => setNewApplication(prev => ({ ...prev, salary: e.target.value }))}
                  placeholder="e.g., $120k-150k"
                  data-testid="input-salary"
                />
              </div>
              
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={newApplication.notes || ''}
                  onChange={(e) => setNewApplication(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional notes..."
                  data-testid="input-notes"
                  rows={3}
                />
              </div>
              
              <Button 
                onClick={handleAddApplication}
                className="w-full"
                data-testid="button-save-application"
              >
                Add Application
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {applications.map((app) => (
          <Card key={app.id} data-testid={`card-application-${app.id}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{app.position}</CardTitle>
                  <p className="text-muted-foreground font-medium">{app.company}</p>
                </div>
                <div className="flex gap-2 items-start">
                  {getStatusBadge(app.status)}
                  <Select 
                    value={app.status} 
                    onValueChange={(value) => handleStatusChange(app.id, value as JobApplication['status'])}
                  >
                    <SelectTrigger className="w-32" data-testid={`select-status-${app.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="screening">Screening</SelectItem>
                      <SelectItem value="interview">Interview</SelectItem>
                      <SelectItem value="offer">Offer</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="declined">Declined</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-medium mb-1">Applied</p>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <CalendarDays className="w-4 h-4" />
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </p>
                </div>
                
                {app.salary && (
                  <div>
                    <p className="font-medium mb-1">Salary</p>
                    <p className="text-muted-foreground">{app.salary}</p>
                  </div>
                )}
                
                {app.followUpDate && (
                  <div>
                    <p className="font-medium mb-1">Follow Up</p>
                    <p className="text-muted-foreground">
                      {new Date(app.followUpDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
              
              {app.notes && (
                <div className="mt-4">
                  <p className="font-medium mb-1">Notes</p>
                  <p className="text-muted-foreground text-sm">{app.notes}</p>
                </div>
              )}
              
              <div className="flex gap-2 mt-4">
                {app.jobUrl && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(app.jobUrl, '_blank')}
                    data-testid={`button-job-url-${app.id}`}
                    className="gap-2"
                  >
                    <ExternalLink className="w-3 h-3" />
                    View Job
                  </Button>
                )}
                
                {app.contactEmail && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.location.href = `mailto:${app.contactEmail}`}
                    data-testid={`button-contact-email-${app.id}`}
                    className="gap-2"
                  >
                    <Mail className="w-3 h-3" />
                    Email Contact
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {applications.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-muted-foreground mb-4">No job applications tracked yet.</p>
              <Button onClick={() => setIsAddingNew(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Add Your First Application
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}