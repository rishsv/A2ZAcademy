import { BookOpen, CheckCircle2, Clock3, AlertTriangle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ASSIGNMENTS = [
  { title: "History Essay Draft", subject: "World History", due: "Tomorrow, 11:59 PM", status: "Due Soon" },
  { title: "Math Worksheet #12", subject: "Algebra I", due: "Thursday, 11:59 PM", status: "Upcoming" },
  { title: "Lab Report", subject: "Earth Science", due: "Completed", status: "Submitted" },
]

export default function StudentAssignmentsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-rose-500/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-rose-700">
          Assignment center
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Assignments</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          This page demonstrates how homework, due dates, and submission state could look inside the student portal.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock3 className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground mt-1">Not yet submitted</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Submitted</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting grading</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground mt-1">All caught up</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BookOpen size={18} /> Current Work</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {ASSIGNMENTS.map((assignment) => (
            <div key={assignment.title} className="rounded-2xl border p-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-semibold">{assignment.title}</div>
                <div className="text-sm text-muted-foreground">{assignment.subject}</div>
                <div className="mt-2 text-xs text-muted-foreground">Due: {assignment.due}</div>
              </div>
              <Badge variant={assignment.status === "Submitted" ? "secondary" : assignment.status === "Due Soon" ? "destructive" : "outline"}>
                {assignment.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}