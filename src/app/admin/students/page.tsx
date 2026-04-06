import { Search, Users, GraduationCap, Mail, Phone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const STUDENTS = [
  { name: "Liam Smith", grade: "Grade 3", guardian: "Emma Smith", status: "Active" },
  { name: "Noah Williams", grade: "Grade 8", guardian: "James Williams", status: "Active" },
  { name: "Olivia Brown", grade: "Kindergarten", guardian: "Sophia Brown", status: "Pending" },
  { name: "Ava Garcia", grade: "Grade 5", guardian: "Isabella Garcia", status: "Active" },
]

export default function AdminStudentsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="rounded-3xl border bg-gradient-to-r from-primary/10 via-background to-background p-6 md:p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-primary">
              Prototype portal
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">Student Directory</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              A live-style sample view for staff to search, review, and manage enrolled students.
            </p>
          </div>
          <Button className="rounded-full">Add Student</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground mt-1">Across all grades</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Enrollments</CardTitle>
            <GraduationCap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground mt-1">This term</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Needs Follow-up</CardTitle>
            <Mail className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9</div>
            <p className="text-xs text-muted-foreground mt-1">Missing documents</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search students or guardian names..." className="pl-9 bg-background" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Export List</Button>
              <Button variant="outline">Filter</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Grade</th>
                  <th className="px-6 py-4">Guardian</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {STUDENTS.map((student) => (
                  <tr key={student.name} className="bg-background hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-semibold">{student.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{student.grade}</td>
                    <td className="px-6 py-4 text-muted-foreground">{student.guardian}</td>
                    <td className="px-6 py-4">
                      <Badge variant={student.status === "Active" ? "secondary" : "outline"}>{student.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Phone size={14} /> Message
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}