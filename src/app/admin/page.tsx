"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, CheckCircle, TrendingUp, Bell, Settings } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 text-green-500">
              <TrendingUp size={14}/> +12% from last year
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Applications</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground mt-1">Pending review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground mt-1">Admissions processed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Open Seats</CardTitle>
            <div className="h-4 w-4 rounded-full border-2 border-muted-foreground flex items-center justify-center p-0.5">
              <div className="bg-muted-foreground w-full h-full rounded-full" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
            <p className="text-xs text-muted-foreground mt-1">For upcoming term</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Liam Smith", grade: "Grade 3", status: "Pending", time: "2 hours ago" },
                { name: "Emma Johnson", grade: "Kindergarten", status: "Reviewed", time: "5 hours ago" },
                { name: "Noah Williams", grade: "Grade 8", status: "Pending", time: "1 day ago" },
              ].map((app, i) => (
                <div key={i} className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{app.name}</p>
                    <p className="text-xs text-muted-foreground">{app.grade} • {app.time}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    app.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 'bg-primary/20 text-primary'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-4 border rounded-xl hover:bg-muted transition-colors gap-3 h-28">
              <FileText className="text-primary" size={28} />
              <span className="text-sm font-medium">Review Apps</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-xl hover:bg-muted transition-colors gap-3 h-28">
              <Bell className="text-primary" size={28} />
              <span className="text-sm font-medium">Post Notice</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-xl hover:bg-muted transition-colors gap-3 h-28">
              <Users className="text-primary" size={28} />
              <span className="text-sm font-medium">Student Directory</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border rounded-xl hover:bg-muted transition-colors gap-3 h-28">
              <Settings className="text-primary" size={28} />
              <span className="text-sm font-medium">Portal Settings</span>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
