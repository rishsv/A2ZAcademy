import { Shield, Palette, BellRing, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-primary/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-primary">
          Admin configuration
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Portal Settings</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Basic branding and account controls for the school portal prototype.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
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

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BellRing size={18} /> Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">Email alerts</div>
                <div className="text-sm text-muted-foreground">Admissions, attendance, and notices</div>
              </div>
              <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">On</div>
            </div>
            <div className="rounded-2xl border p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">SMS alerts</div>
                <div className="text-sm text-muted-foreground">Optional guardian reminders</div>
              </div>
              <div className="rounded-full bg-muted px-3 py-1 text-sm font-semibold text-muted-foreground">Off</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm md:col-span-2">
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
      </div>
    </div>
  )
}