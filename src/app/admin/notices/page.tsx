import { Bell, Megaphone, Pin, Send } from "lucide-react"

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
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-amber-500/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-amber-700">
              Staff communication demo
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">Notices & Announcements</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Draft and publish school-wide updates, or target a specific audience in the portal prototype.
            </p>
          </div>
          <Button className="rounded-full gap-2"><Send size={16} /> Publish</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Megaphone size={18} /> Compose Notice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border bg-muted/20 p-4 text-sm text-muted-foreground">
              This is a static prototype flow. In a live build we would connect this form to roles, approvals, and delivery channels.
            </div>
            <Textarea rows={7} placeholder="Write a new announcement for parents, staff, or students..." />
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" className="gap-2"><Pin size={16} /> Pin to dashboard</Button>
              <Button variant="outline">Save draft</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell size={18} /> Recent Notices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {NOTICES.map((notice) => (
              <div key={notice.title} className="rounded-2xl border p-4 hover:bg-muted/20 transition-colors">
                <div className="font-semibold">{notice.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">Audience: {notice.audience}</div>
                <div className="mt-2 text-xs text-muted-foreground">{notice.time}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}