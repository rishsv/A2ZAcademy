"use client"

import { motion } from "framer-motion"
import { Shield, Palette, BellRing, Save, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AdminSettingsPage() {
  return (
    <div className="relative mx-auto max-w-5xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-2 top-2 h-36 w-36 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border bg-gradient-to-r from-fuchsia-100/70 via-white to-cyan-100/60 p-6 shadow-sm md:p-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-fuchsia-700">
          <Sparkles size={14} /> Admin configuration
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Portal Settings</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Brand, alerts, and access controls for your school operations panel.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Palette size={18} /> Branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="school-name">School name</Label>
                <Input id="school-name" defaultValue="A2Z Academy" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-email">Support email</Label>
                <Input id="support-email" defaultValue="support@a2zacademy.edu" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 }}>
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BellRing size={18} /> Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-2xl border p-4">
                <div>
                  <div className="font-medium">Email alerts</div>
                  <div className="text-sm text-muted-foreground">Admissions, attendance, and notices</div>
                </div>
                <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">On</div>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-2xl border p-4">
                <div>
                  <div className="font-medium">SMS alerts</div>
                  <div className="text-sm text-muted-foreground">Optional guardian reminders</div>
                </div>
                <div className="rounded-full bg-muted px-3 py-1 text-sm font-semibold text-muted-foreground">Off</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="md:col-span-2">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Shield size={18} /> Access</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-medium">Staff roles and permissions</div>
                <p className="text-sm text-muted-foreground">Manage who can view admissions, student records, and portal notices.</p>
              </div>
              <Button className="gap-2"><Save size={16} /> Save changes</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
