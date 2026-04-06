"use client"

import { motion } from "framer-motion"
import { BookOpen, TrendingUp, Award, Users, Sparkles } from "lucide-react"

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
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-6 top-4 h-36 w-36 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border bg-gradient-to-r from-violet-100/70 via-white to-cyan-100/60 p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-violet-700">
          <Sparkles size={14} /> Learning Lens
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">My Academics</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Track grades and subject progress with a playful, easy-to-scan learning board.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "GPA", value: "3.8", note: "+0.2 since last term", icon: TrendingUp },
          { title: "Core Subjects", value: "4", note: "Tracked this semester", icon: BookOpen },
          { title: "Honors", value: "6", note: "Achievement badges earned", icon: Award },
        ].map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * idx }}>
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
          <CardTitle>Subject Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {COURSES.map((course, index) => (
            <motion.div key={course.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * index }} className="rounded-2xl border bg-white/70 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold">{course.name}</div>
                  <div className="text-sm text-muted-foreground">Current grade and completion progress</div>
                </div>
                <Badge>{course.grade}</Badge>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" style={{ width: `${course.progress}%` }} />
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Users size={18} /> Academic Support</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Meet your counselor to build weekly learning goals and study plans.</CardContent>
      </Card>
    </div>
  )
}
