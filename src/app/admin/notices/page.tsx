"use client"

import { motion } from "framer-motion"
import { Bell, Megaphone, Pin, Send, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

const NOTICES = [
  { title: "Parent-teacher conference week", audience: "All families", time: "Today, 9:00 AM" },
  { title: "Science fair registration open", audience: "Grades 3-8", time: "Yesterday, 2:15 PM" },
  { title: "Uniform reminder", audience: "All students", time: "Oct 11, 2026" },
]

export default function AdminNoticesPage() {
  return (
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-4 h-40 w-40 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="absolute right-0 top-24 h-44 w-44 rounded-full bg-sky-300/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border bg-gradient-to-r from-amber-100/70 via-white to-sky-100/60 p-6 shadow-sm md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-amber-700">
              <Sparkles size={14} /> Broadcast Desk
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">Notices & Announcements</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">Compose fast updates for families and students with clear visibility.</p>
          </div>
          <Button className="gap-2 rounded-full"><Send size={16} /> Publish</Button>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Megaphone size={18} /> Compose Notice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border bg-muted/20 p-4 text-sm text-muted-foreground">
                Draft once, pin important updates, and share to role-based streams.
              </div>
              <Textarea rows={7} placeholder="Write a new announcement for parents, staff, or students..." />
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" className="gap-2"><Pin size={16} /> Pin to dashboard</Button>
                <Button variant="outline">Save draft</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Bell size={18} /> Recent Notices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {NOTICES.map((notice, index) => (
                <motion.div
                  key={notice.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.06 }}
                  className="rounded-2xl border bg-white/70 p-4 transition-colors hover:bg-amber-50/40"
                >
                  <div className="font-semibold">{notice.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">Audience: {notice.audience}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{notice.time}</div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
