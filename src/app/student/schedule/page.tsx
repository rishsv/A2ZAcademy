"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, TimerReset, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const SESSIONS = [
  { time: "08:30 AM", className: "Algebra I", room: "Room 204", status: "Completed" },
  { time: "10:00 AM", className: "World History", room: "Room 112", status: "In Progress" },
  { time: "11:30 AM", className: "Earth Science", room: "Lab B", status: "Upcoming" },
  { time: "01:00 PM", className: "Physical Education", room: "Gym", status: "Upcoming" },
]

export default function StudentSchedulePage() {
  return (
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-8 h-36 w-36 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-44 w-44 rounded-full bg-lime-300/20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border bg-gradient-to-r from-cyan-100/70 via-white to-lime-100/60 p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-cyan-700"><Sparkles size={14} /> Rhythm Planner</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Schedule</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">See your day at a glance with timeline-style class cards and status updates.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Today", value: "4 Classes", note: "All on-site", icon: Calendar },
          { title: "Next class", value: "11:30 AM", note: "Earth Science in Lab B", icon: Clock },
          { title: "Study time", value: "2h 15m", note: "Planned for this evening", icon: TimerReset },
        ].map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07 }}>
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
          <CardTitle>Class Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {SESSIONS.map((session, index) => (
            <motion.div key={session.className} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * index }} className="flex flex-col gap-4 rounded-2xl border bg-white/70 p-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="min-w-24 rounded-xl border bg-background px-3 py-2 text-center text-sm font-semibold shadow-sm">{session.time}</div>
                <div>
                  <div className="font-semibold">{session.className}</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14} /> {session.room}</div>
                </div>
              </div>
              <Badge variant={session.status === "Completed" ? "secondary" : session.status === "In Progress" ? "default" : "outline"}>{session.status}</Badge>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
