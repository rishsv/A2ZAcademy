"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { GraduationCap, BookOpen, Calendar, Award, LogOut, Bell, FileText, User } from "lucide-react"

const STUDENT_NAV = [
  { name: "Dashboard", href: "/student", icon: <GraduationCap size={20} /> },
  { name: "My Academics", href: "/student/academics", icon: <BookOpen size={20} /> },
  { name: "Schedule", href: "/student/schedule", icon: <Calendar size={20} /> },
  { name: "Assignments", href: "/student/assignments", icon: <FileText size={20} /> },
  { name: "Achievements", href: "/student/achievements", icon: <Award size={20} /> },
]

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-muted/10">
      {/* Student Sidebar */}
      <aside className="w-64 bg-background border-r hidden md:flex flex-col fixed inset-y-0 z-10 shadow-sm">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <GraduationCap size={20} />
            </div>
            Student Portal
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {STUDENT_NAV.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t bg-muted/20">
          <div className="flex items-center gap-3 mb-4 px-3">
            <div className="size-10 rounded-full bg-primary/20 text-primary flex items-center justify-center border border-primary/30">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">John Doe</p>
              <p className="text-xs text-muted-foreground">Grade 8 • S12345</p>
            </div>
          </div>
          <Link href="/login" className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border hover:bg-muted transition-colors">
            <LogOut size={16} />
            Log out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 relative flex flex-col min-h-screen md:h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-background border-b flex items-center justify-between px-4 md:px-6 shrink-0 z-10 shadow-sm">
          <h1 className="text-lg font-bold tracking-tight">
            {STUDENT_NAV.find(n => n.href === pathname)?.name || "Dashboard"}
          </h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground border-r pr-4">
              <span>Fall Semester 2026</span>
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 size-2.5 rounded-full bg-primary border-2 border-background" />
            </button>
          </div>
        </header>

        {/* Mobile Portal Navigation */}
        <div className="md:hidden border-b bg-background px-3 py-2 overflow-x-auto">
          <nav className="flex items-center gap-2 min-w-max">
            {STUDENT_NAV.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
