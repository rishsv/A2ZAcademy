import { Award, Medal, Star, Target } from "lucide-react"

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
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-emerald-500/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-emerald-700">
          Recognition board
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Achievements</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          A polished example of how badges, milestones, and recognition can be shown after student login.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground mt-1">Across academics and attendance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Milestones</CardTitle>
            <Target className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">Year-long goals in progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Next Award</CardTitle>
            <Star className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Reading Star</div>
            <p className="text-xs text-muted-foreground mt-1">2 books remaining</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle>Badge Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((achievement) => {
              const Icon = achievement.icon
              return (
                <div key={achievement.name} className="rounded-2xl border bg-muted/20 p-5 text-center">
                  <div className={`mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-background shadow-sm ${achievement.tone}`}>
                    <Icon size={24} />
                  </div>
                  <div className="font-semibold">{achievement.name}</div>
                  <div className="mt-2 text-xs text-muted-foreground">Earned this term</div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Badge>Recognition</Badge></CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Students can use this area to track academic milestones, attendance streaks, and special recognitions in a production version.
        </CardContent>
      </Card>
    </div>
  )
}