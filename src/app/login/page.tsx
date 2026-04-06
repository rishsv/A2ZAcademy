"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { GraduationCap, ArrowLeft, KeyRound, User, Sparkles, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent, role: "student" | "admin") => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate auth & redirect
    setTimeout(() => {
      window.location.href = role === "admin" ? "/admin" : "/student"
    }, 1500)
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft size={16} /> Back to Homepage
          </Button>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 py-16 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-6xl"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="hidden lg:block rounded-3xl overflow-hidden border-2 border-orange-200 bg-background shadow-xl">
              <div className="p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-semibold">
                  <Sparkles size={14} /> Secure Parent & Staff Portal
                </div>
                <h2 className="mt-4 text-4xl font-bold font-display leading-tight">Welcome Back To A2Z Academy</h2>
                <p className="mt-3 text-muted-foreground">Track progress, assignments, school notices, and communication in one place.</p>
              </div>
              <div className="px-8 pb-8">
                <div className="rounded-2xl overflow-hidden border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600"
                    alt="Teacher supporting students"
                    className="h-72 w-full object-cover"
                  />
                </div>
                <div className="mt-4 rounded-2xl border bg-muted/30 p-4 text-sm text-muted-foreground flex items-center gap-2">
                  <ShieldCheck size={16} className="text-primary" />
                  SSL encrypted login for parents, students, and staff.
                </div>
              </div>
            </div>

            <div>
              <div className="text-center mb-8">
                <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl tracking-tight text-primary mb-2">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                    <GraduationCap size={24} />
                  </div>
                  A2Z Academy
                </Link>
                <h1 className="text-2xl font-bold mt-4 font-display">Welcome to the Portal</h1>
                <p className="text-muted-foreground text-sm">Sign in to access your account dashboard</p>
              </div>

              <Tabs defaultValue="student" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 rounded-2xl h-12">
                  <TabsTrigger value="student">Student / Parent</TabsTrigger>
                  <TabsTrigger value="admin">Staff / Admin</TabsTrigger>
                </TabsList>

                <TabsContent value="student">
                  <Card className="border-2 border-sky-200 shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-display">Student Portal</CardTitle>
                      <CardDescription>Enter your student ID and password.</CardDescription>
                    </CardHeader>
                    <form onSubmit={(e) => handleLogin(e, "student")}>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="s-id">Student ID</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input id="s-id" placeholder="e.g. S12345" className="pl-9" required />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="s-password">Password</Label>
                            <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                          </div>
                          <div className="relative">
                            <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input id="s-password" type="password" className="pl-9" required />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button type="submit" className="w-full h-12 text-md" disabled={isLoading}>
                          {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                      </CardFooter>
                    </form>
                  </Card>
                </TabsContent>

                <TabsContent value="admin">
                  <Card className="border-2 border-orange-200 shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-display">Staff Portal</CardTitle>
                      <CardDescription>Enter your staff email and password.</CardDescription>
                    </CardHeader>
                    <form onSubmit={(e) => handleLogin(e, "admin")}>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="a-email">Staff Email</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input id="a-email" type="email" placeholder="name@a2zacademy.edu" className="pl-9" required />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="a-password">Password</Label>
                            <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                          </div>
                          <div className="relative">
                            <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input id="a-password" type="password" className="pl-9" required />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button type="submit" className="w-full h-12 text-md" disabled={isLoading}>
                          {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                      </CardFooter>
                    </form>
                  </Card>
                </TabsContent>
              </Tabs>

              <div className="text-center mt-6 text-sm text-muted-foreground">
                <p>Protected by reCAPTCHA & Secure SSL.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
