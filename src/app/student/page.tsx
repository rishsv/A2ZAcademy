"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, AlertCircle, Clock, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function StudentDashboard() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Welcome Hero */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome back, John! 🎓</h2>
          <p className="text-muted-foreground text-lg">You have <span className="font-semibold text-foreground">2 assignments</span> due this week. Keep up the great work!</p>
        </div>
        <div className="shrink-0 flex items-center gap-4 bg-background p-4 rounded-2xl border shadow-sm">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Overall GPA</div>
            <div className="text-3xl font-bold text-primary text-center">3.8</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Today's Classes */}
        <Card className="col-span-1 md:col-span-2 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 tracking-tight">
              <Clock className="text-primary" size={20} /> 
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "08:30 AM", name: "Algebra I", room: "Room 204", status: "Completed" },
                { time: "10:00 AM", name: "World History", room: "Room 112", status: "In Progress" },
                { time: "11:30 AM", name: "Earth Science", room: "Lab B", status: "Upcoming" },
                { time: "01:00 PM", name: "Physical Education", room: "Gym", status: "Upcoming" },
              ].map((cls, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl hover:border-primary/30 transition-colors bg-muted/20">
                  <div className="flex items-center gap-4">
                    <div className="bg-background rounded-lg p-2 text-sm font-semibold border shadow-sm min-w-24 text-center">
                      {cls.time}
                    </div>
                    <div>
                      <p className="font-bold text-base">{cls.name}</p>
                      <p className="text-sm text-muted-foreground">{cls.room}</p>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <Badge variant={cls.status === 'Completed' ? 'secondary' : cls.status === 'In Progress' ? 'default' : 'outline'} className={cls.status === 'In Progress' ? 'bg-primary text-primary-foreground' : ''}>
                      {cls.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Up Next & Tasks */}
        <div className="space-y-6">
          <Card className="border-border/50 shadow-sm border-t-4 border-t-destructive">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="text-destructive" size={18} /> Due Soon
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background border p-3 rounded-xl flex gap-3">
                <BookOpen className="text-muted-foreground mt-0.5" size={16} />
                <div>
                  <p className="text-sm font-bold">History Essay Draft</p>
                  <p className="text-xs text-destructive font-medium mt-1">Tomorrow, 11:59 PM</p>
                </div>
              </div>
              <div className="bg-background border p-3 rounded-xl flex gap-3">
                <BookOpen className="text-muted-foreground mt-0.5" size={16} />
                <div>
                  <p className="text-sm font-bold">Math Worksheet #12</p>
                  <p className="text-xs text-muted-foreground font-medium mt-1">Thursday, 11:59 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm border-t-4 border-t-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={18} /> Recent Grades
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <div>
                  <p className="text-sm font-medium">Science Quiz 3</p>
                  <p className="text-xs text-muted-foreground">Earth Science</p>
                </div>
                <div className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">A- (92%)</div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Book Report</p>
                  <p className="text-xs text-muted-foreground">Language Arts</p>
                </div>
                <div className="text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded">A (96%)</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
