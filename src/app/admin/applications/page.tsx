"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Filter, CheckCircle, XCircle, FileText, ChevronDown, MoreHorizontal, Sparkles } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const MOCK_APPLICATIONS = [
  { id: "APP-1001", student: "Liam Smith", parent: "Emma Smith", grade: "Grade 3", date: "2026-10-01", status: "Pending" },
  { id: "APP-1002", student: "Noah Williams", parent: "James Williams", grade: "Grade 8", date: "2026-10-02", status: "Under Review" },
  { id: "APP-1003", student: "Olivia Brown", parent: "Sophia Brown", grade: "Kindergarten", date: "2026-10-02", status: "Approved" },
  { id: "APP-1004", student: "Elijah Jones", parent: "William Jones", grade: "Grade 1", date: "2026-10-04", status: "Pending" },
  { id: "APP-1005", student: "Ava Garcia", parent: "Isabella Garcia", grade: "Grade 5", date: "2026-10-05", status: "Rejected" },
  { id: "APP-1006", student: "James Miller", parent: "Benjamin Miller", grade: "Grade 3", date: "2026-10-06", status: "Approved" },
]

export default function AdminApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredApps = MOCK_APPLICATIONS.filter(
    (app) => app.student.toLowerCase().includes(searchTerm.toLowerCase()) || app.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "Under Review":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Approved":
        return "bg-green-100 text-green-700 border-green-200"
      case "Rejected":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-10 top-0 h-36 w-36 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute right-8 top-24 h-44 w-44 rounded-full bg-rose-300/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border bg-gradient-to-r from-cyan-100/70 via-white to-rose-100/60 p-6 md:p-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-cyan-700">
          <Sparkles size={14} /> Admissions Studio
        </div>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Applications</h1>
            <p className="text-muted-foreground">Review, decide, and move admissions forward with animated queue tracking.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2"><FileText size={16} /> Export CSV</Button>
            <Button className="gap-2">New Application</Button>
          </div>
        </div>
      </motion.div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by student or App ID"
                className="bg-white pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="gap-2"><Filter size={16} /> Grade</Button>
              <Button variant="outline" className="gap-2">Status <ChevronDown size={14} /></Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs font-semibold uppercase text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">App ID</th>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Grade</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredApps.length > 0 ? (
                  filteredApps.map((app, index) => (
                    <motion.tr
                      key={app.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * index }}
                      className="bg-background transition-colors hover:bg-cyan-50/40"
                    >
                      <td className="px-6 py-4 font-medium">{app.id}</td>
                      <td className="px-6 py-4">
                        <div className="font-semibold">{app.student}</div>
                        <div className="text-xs text-muted-foreground">Parent: {app.parent}</div>
                      </td>
                      <td className="px-6 py-4">{app.grade}</td>
                      <td className="px-6 py-4 text-muted-foreground">{app.date}</td>
                      <td className="px-6 py-4">
                        <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-600 hover:bg-emerald-100" title="Approve">
                            <CheckCircle size={17} />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:bg-red-100" title="Reject">
                            <XCircle size={17} />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="More">
                            <MoreHorizontal size={17} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No applications found for "{searchTerm}"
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
