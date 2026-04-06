"use client"

import { motion } from "framer-motion"
import { Award, Medal, Star, Target, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ACHIEVEMENTS = [
  { name: "Honor Roll", icon: Award, tone: "text-primary" },
  { name: "Perfect Attendance", icon: Medal, tone: "text-amber-500" },
  { name: "Math Champion", icon: Star, tone: "text-rose-500" },
  { name: "Reading Goal", icon: Target, tone: "text-emerald-500" },
]

export default function StudentAchievementsPage() {
  return (
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-8 h-36 w-36 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-42 w-42 rounded-full bg-yellow-300/20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border bg-gradient-to-r from-emerald-100/70 via-white to-yellow-100/60 p-6 shadow-sm md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-700"><Sparkles size={14} /> Recognition board</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Achievements</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Celebrate your progress with badges, streaks, and milestone cards.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Badges Earned", value: "6", note: "Across academics and attendance", icon: Award },
          { title: "Milestones", value: "3", note: "Year-long goals in progress", icon: Target },
          { title: "Next Award", value: "Reading Star", note: "2 books remaining", icon: Star },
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
          <CardTitle>Badge Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div key={achievement.name} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.06 * index }} className="rounded-2xl border bg-white/80 p-5 text-center">
                  <div className={`mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-background shadow-sm ${achievement.tone}`}>
                    <Icon size={24} />
                  </div>
                  <div className="font-semibold">{achievement.name}</div>
                  <div className="mt-2 text-xs text-muted-foreground">Earned this term</div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Badge>Recognition</Badge></CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Track badges, attendance streaks, and personal goals in one celebratory space.</CardContent>
      </Card>
    </div>
  )
}
