"use client"

import { motion } from "framer-motion"
import { Search, Users, GraduationCap, Mail, Phone, Sparkles } from "lucide-react"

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
    <div className="relative mx-auto max-w-7xl space-y-6 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-48 w-48 rounded-full bg-emerald-300/20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border bg-gradient-to-r from-indigo-100/70 via-white to-emerald-100/70 p-6 md:p-8"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles size={14} /> Directory Mode
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">Student Directory</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">Search students, connect with guardians, and trigger quick follow-ups.</p>
          </div>
          <Button className="rounded-full">Add Student</Button>
        </div>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Total Students", value: "1,248", note: "Across all grades", icon: Users },
          { title: "New Enrollments", value: "32", note: "This term", icon: GraduationCap },
          { title: "Needs Follow-up", value: "9", note: "Missing documents", icon: Mail },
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
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search students or guardians" className="bg-white pl-9" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Export List</Button>
              <Button variant="outline">Filter</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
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
                {STUDENTS.map((student, index) => (
                  <motion.tr
                    key={student.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                    className="bg-background transition-colors hover:bg-indigo-50/40"
                  >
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
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
