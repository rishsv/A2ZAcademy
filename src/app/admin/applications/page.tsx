"use client"

import { useState } from "react"
import { Search, Filter, CheckCircle, XCircle, FileText, ChevronDown, MoreHorizontal } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const MOCK_APPLICATIONS = [
  { id: "APP-1001", student: "Liam Smith", parent: "Emma Smith", grade: "Grade 3", date: "2026-10-01", status: "Pending", gpa: "-", notes: "Waiting on transcripts" },
  { id: "APP-1002", student: "Noah Williams", parent: "James Williams", grade: "Grade 8", date: "2026-10-02", status: "Under Review", gpa: "3.8", notes: "Interview scheduled" },
  { id: "APP-1003", student: "Olivia Brown", parent: "Sophia Brown", grade: "Kindergarten", date: "2026-10-02", status: "Approved", gpa: "-", notes: "Deposit paid" },
  { id: "APP-1004", student: "Elijah Jones", parent: "William Jones", grade: "Grade 1", date: "2026-10-04", status: "Pending", gpa: "-", notes: "Incomplete form" },
  { id: "APP-1005", student: "Ava Garcia", parent: "Isabella Garcia", grade: "Grade 5", date: "2026-10-05", status: "Rejected", gpa: "2.5", notes: "Does not meet criteria" },
  { id: "APP-1006", student: "James Miller", parent: "Benjamin Miller", grade: "Grade 3", date: "2026-10-06", status: "Approved", gpa: "4.0", notes: "" },
]

export default function AdminApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredApps = MOCK_APPLICATIONS.filter(app => 
    app.student.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Pending": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200"
      case "Under Review": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200"
      case "Approved": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200"
      case "Rejected": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200"
      default: return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admissions Management</h1>
          <p className="text-muted-foreground">Review and process prospective student applications.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2"><FileText size={16}/> Export CSV</Button>
          <Button className="gap-2">New Application</Button>
        </div>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by student name or Application ID..." 
                className="pl-9 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Button variant="outline" className="w-full md:w-auto gap-2">
                <Filter size={16} /> Filter by Grade
              </Button>
              <Button variant="outline" className="w-full md:w-auto gap-2">
                Status <ChevronDown size={14}/>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/40 font-semibold border-b">
                <tr>
                  <th className="px-6 py-4">App ID</th>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Grade</th>
                  <th className="px-6 py-4">Date Applied</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredApps.length > 0 ? filteredApps.map((app) => (
                  <tr key={app.id} className="bg-background hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{app.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">{app.student}</div>
                      <div className="text-muted-foreground text-xs">Parent: {app.parent}</div>
                    </td>
                    <td className="px-6 py-4 font-medium">{app.grade}</td>
                    <td className="px-6 py-4 text-muted-foreground">{app.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10" title="Approve">
                          <CheckCircle size={18} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" title="Reject">
                          <XCircle size={18} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="More Options">
                          <MoreHorizontal size={18} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No applications found matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
