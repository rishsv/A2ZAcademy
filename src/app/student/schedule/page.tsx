import { Calendar, Clock, MapPin, TimerReset } from "lucide-react"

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
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-cyan-500/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-cyan-700">
          Daily routine view
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Schedule</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          A prototype timetable that shows how classes and room assignments can be presented after login.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4 Classes</div>
            <p className="text-xs text-muted-foreground mt-1">All on-site</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Next class</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">11:30 AM</div>
            <p className="text-xs text-muted-foreground mt-1">Earth Science in Lab B</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Study time</CardTitle>
            <TimerReset className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h 15m</div>
            <p className="text-xs text-muted-foreground mt-1">Planned for this evening</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle>Class Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {SESSIONS.map((session) => (
            <div key={session.className} className="flex flex-col gap-4 rounded-2xl border p-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="min-w-24 rounded-xl border bg-background px-3 py-2 text-center text-sm font-semibold shadow-sm">
                  {session.time}
                </div>
                <div>
                  <div className="font-semibold">{session.className}</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14} /> {session.room}</div>
                </div>
              </div>
              <Badge variant={session.status === "Completed" ? "secondary" : session.status === "In Progress" ? "default" : "outline"}>
                {session.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}