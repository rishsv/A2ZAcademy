"use client"

import { motion } from "framer-motion"
import { BookOpen, CheckCircle2, Clock3, AlertTriangle, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ASSIGNMENTS = [
  { title: "History Essay Draft", subject: "World History", due: "Tomorrow, 11:59 PM", status: "Due Soon" },
  { title: "Math Worksheet #12", subject: "Algebra I", due: "Thursday, 11:59 PM", status: "Upcoming" },
  { title: "Lab Report", subject: "Earth Science", due: "Completed", status: "Submitted" },
]

export default function StudentAssignmentsPage() {
  return (
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-8 h-36 w-36 rounded-full bg-rose-300/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-40 w-40 rounded-full bg-orange-300/20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border bg-gradient-to-r from-rose-100/70 via-white to-orange-100/60 p-6 shadow-sm md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-rose-700"><Sparkles size={14} /> Assignment center</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Assignments</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Track homework, due times, and submissions with clear status chips and animated rows.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Pending", value: "2", note: "Not yet submitted", icon: Clock3 },
          { title: "Submitted", value: "7", note: "Awaiting grading", icon: CheckCircle2 },
          { title: "Overdue", value: "0", note: "All caught up", icon: AlertTriangle },
        ].map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div key={item.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                  <Icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{item.value}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BookOpen size={18} /> Current Work</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {ASSIGNMENTS.map((assignment, index) => (
            <motion.div key={assignment.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * index }} className="flex flex-col gap-4 rounded-2xl border bg-white/70 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-semibold">{assignment.title}</div>
                <div className="text-sm text-muted-foreground">{assignment.subject}</div>
                <div className="mt-2 text-xs text-muted-foreground">Due: {assignment.due}</div>
              </div>
              <Badge variant={assignment.status === "Submitted" ? "secondary" : assignment.status === "Due Soon" ? "destructive" : "outline"}>{assignment.status}</Badge>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
