"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, CheckCircle, TrendingUp, Bell, Settings, Sparkles, Rocket } from "lucide-react"

const stats = [
  { title: "Total Students", value: "1,248", note: "+12% from last year", icon: Users, tone: "text-sky-600" },
  { title: "New Applications", value: "42", note: "Pending review", icon: FileText, tone: "text-amber-600" },
  { title: "Approved Today", value: "8", note: "Admissions processed", icon: CheckCircle, tone: "text-emerald-600" },
  { title: "Open Seats", value: "52", note: "For upcoming term", icon: Rocket, tone: "text-violet-600" },
]

const recent = [
  { name: "Liam Smith", grade: "Grade 3", status: "Pending", time: "2 hours ago" },
  { name: "Emma Johnson", grade: "Kindergarten", status: "Reviewed", time: "5 hours ago" },
  { name: "Noah Williams", grade: "Grade 8", status: "Pending", time: "1 day ago" },
]

const quickActions = [
  { label: "Review Apps", icon: FileText },
  { label: "Post Notice", icon: Bell },
  { label: "Student Directory", icon: Users },
  { label: "Portal Settings", icon: Settings },
]

export default function AdminDashboard() {
  return (
    <div className="relative mx-auto max-w-6xl space-y-8 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-12 top-4 h-40 w-40 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="absolute right-0 top-28 h-44 w-44 rounded-full bg-amber-300/25 blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-3xl border bg-gradient-to-r from-sky-100/70 via-white to-amber-100/60 p-6 shadow-sm md:p-8"
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-sky-700">
          <span className="rounded-full border bg-white/90 px-3 py-1">Admin playground</span>
          <span className="rounded-full border bg-white/90 px-3 py-1">Live snapshot</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Command Center</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Admissions, notices, and student data in one animated control room built for fast school-day decisions.
        </p>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index }}
            >
              <Card className="glass-surface border-white/70">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className={`h-4 w-4 ${stat.tone}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <TrendingUp size={13} className="text-emerald-600" /> {stat.note}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles size={18} /> Recent Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recent.map((app, index) => (
                  <motion.div
                    key={app.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + index * 0.08 }}
                    className="flex items-center justify-between rounded-2xl border bg-white/70 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold">{app.name}</p>
                      <p className="text-xs text-muted-foreground">{app.grade} â€¢ {app.time}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${app.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-sky-100 text-sky-700"}`}>
                      {app.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <motion.button
                    key={action.label}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.28 + index * 0.06 }}
                    className="group flex h-28 flex-col items-center justify-center gap-3 rounded-2xl border bg-gradient-to-b from-white to-sky-50/60 p-4 transition-transform hover:-translate-y-1"
                  >
                    <Icon className="text-sky-600 transition-transform group-hover:scale-110" size={26} />
                    <span className="text-sm font-semibold">{action.label}</span>
                  </motion.button>
                )
              })}
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  )
}
