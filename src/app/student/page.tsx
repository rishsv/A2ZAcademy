"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, AlertCircle, Clock, CheckCircle2, Sparkles, Trophy } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const schedule = [
  { time: "08:30 AM", name: "Algebra I", room: "Room 204", status: "Completed" },
  { time: "10:00 AM", name: "World History", room: "Room 112", status: "In Progress" },
  { time: "11:30 AM", name: "Earth Science", room: "Lab B", status: "Upcoming" },
  { time: "01:00 PM", name: "Physical Education", room: "Gym", status: "Upcoming" },
]

export default function StudentDashboard() {
  return (
    <div className="relative mx-auto max-w-6xl space-y-8 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-8 top-6 h-36 w-36 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-44 w-44 rounded-full bg-pink-300/25 blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border bg-gradient-to-r from-sky-100/70 via-white to-pink-100/70 p-8 shadow-sm"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-sky-700">
              <Sparkles size={14} /> Student Adventure Board
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Welcome back, John!</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              You have <span className="font-semibold text-foreground">2 assignments</span> due this week. You are doing great.
            </p>
          </div>
          <div className="rounded-2xl border bg-white/90 p-5 text-center shadow-sm">
            <div className="text-sm text-muted-foreground">Overall GPA</div>
            <div className="text-4xl font-bold text-sky-700">3.8</div>
          </div>
        </div>
      </motion.section>

      <div className="grid gap-6 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 tracking-tight"><Clock className="text-primary" size={20} /> Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schedule.map((cls, i) => (
                  <motion.div
                    key={cls.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex flex-col justify-between gap-3 rounded-xl border bg-muted/20 p-4 transition-colors hover:border-primary/30 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      <div className="min-w-24 rounded-lg border bg-background p-2 text-center text-sm font-semibold shadow-sm">{cls.time}</div>
                      <div>
                        <p className="text-base font-bold">{cls.name}</p>
                        <p className="text-sm text-muted-foreground">{cls.room}</p>
                      </div>
                    </div>
                    <Badge variant={cls.status === "Completed" ? "secondary" : cls.status === "In Progress" ? "default" : "outline"}>
                      {cls.status}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-t-4 border-t-destructive shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg"><AlertCircle className="text-destructive" size={18} /> Due Soon</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "History Essay Draft", due: "Tomorrow, 11:59 PM" },
                  { title: "Math Worksheet #12", due: "Thursday, 11:59 PM" },
                ].map((task) => (
                  <div key={task.title} className="flex gap-3 rounded-xl border bg-white/80 p-3">
                    <BookOpen className="mt-0.5 text-muted-foreground" size={16} />
                    <div>
                      <p className="text-sm font-bold">{task.title}</p>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">{task.due}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="border-t-4 border-t-emerald-500 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg"><CheckCircle2 className="text-emerald-500" size={18} /> Recent Grades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="text-sm font-medium">Science Quiz 3</p>
                    <p className="text-xs text-muted-foreground">Earth Science</p>
                  </div>
                  <div className="rounded bg-emerald-50 px-2 py-1 text-sm font-bold text-emerald-700">A- (92%)</div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Book Report</p>
                    <p className="text-xs text-muted-foreground">Language Arts</p>
                  </div>
                  <div className="rounded bg-primary/10 px-2 py-1 text-sm font-bold text-primary">A (96%)</div>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 p-2 text-xs font-semibold text-amber-700">
                  <Trophy size={14} /> Top 10% in Language Arts this month
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
