"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, GraduationCap, Users, Settings, LogOut, Bell, FileText } from "lucide-react"

const ADMIN_NAV = [
  { name: "Dashboard", href: "/admin", icon: <LayoutDashboard size={20} /> },
  { name: "Applications", href: "/admin/applications", icon: <FileText size={20} /> },
  { name: "Students", href: "/admin/students", icon: <Users size={20} /> },
  { name: "Notices", href: "/admin/notices", icon: <Bell size={20} /> },
  { name: "Settings", href: "/admin/settings", icon: <Settings size={20} /> },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-muted/10">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-background border-r hidden md:flex flex-col fixed inset-y-0 z-10">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <GraduationCap size={20} />
            </div>
            Admin Portal
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t">
          <div className="flex items-center gap-3 mb-4 px-3">
            <div className="size-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
              SA
            </div>
            <div>
              <p className="text-sm font-medium">Super Admin</p>
              <p className="text-xs text-muted-foreground">admin@a2z.edu</p>
            </div>
          </div>
          <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
            <LogOut size={20} />
            Log out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 relative flex flex-col min-h-screen md:h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-background border-b flex items-center justify-between px-4 md:px-6 shrink-0">
          <h1 className="text-lg font-semibold">
            {ADMIN_NAV.find(n => n.href === pathname)?.name || "Dashboard"}
          </h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" />
            </button>
          </div>
        </header>

        {/* Mobile Portal Navigation */}
        <div className="md:hidden border-b bg-background px-3 py-2 overflow-x-auto">
          <nav className="flex items-center gap-2 min-w-max">
            {ADMIN_NAV.map((item) => {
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
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
