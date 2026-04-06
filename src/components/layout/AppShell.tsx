"use client"

import { usePathname } from "next/navigation"

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isPortalRoute = pathname.startsWith("/admin") || pathname.startsWith("/student")

  if (isPortalRoute) {
    return <>{children}</>
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )
}