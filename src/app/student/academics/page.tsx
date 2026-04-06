import { BookOpen, TrendingUp, Award, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const COURSES = [
  { name: "Algebra I", grade: "A-", progress: 88 },
  { name: "World History", grade: "A", progress: 94 },
  { name: "Earth Science", grade: "B+", progress: 81 },
  { name: "Language Arts", grade: "A", progress: 96 },
]

export default function StudentAcademicsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-primary/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-primary">
          Student portal demo
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">My Academics</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          A clean overview of grades, progress, and class performance for the student-facing prototype.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">GPA</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.8</div>
            <p className="text-xs text-muted-foreground mt-1">+0.2 since last term</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Core Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground mt-1">Tracked this semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Honors</CardTitle>
            <Award className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground mt-1">Achievement badges earned</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle>Subject Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {COURSES.map((course) => (
            <div key={course.name} className="rounded-2xl border p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold">{course.name}</div>
                  <div className="text-sm text-muted-foreground">Current grade and completion progress</div>
                </div>
                <Badge>{course.grade}</Badge>
              </div>
              <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${course.progress}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Users size={18} /> Academic Support</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Meet with your homeroom teacher or counselor to review progress, plan interventions, and support next steps.
        </CardContent>
      </Card>
    </div>
  )
}