"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { GraduationCap, ArrowLeft, KeyRound, User } from "lucide-react"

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
      <div className="absolute top-4 left-4 md:top-8 md:left-8">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft size={16} /> Back to Homepage
          </Button>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl tracking-tight text-primary mb-2">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <GraduationCap size={24} />
              </div>
              A2Z Academy
            </Link>
            <h1 className="text-2xl font-bold mt-4">Welcome to the Portal</h1>
            <p className="text-muted-foreground text-sm">Sign in to access your account dashboard</p>
          </div>

          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="student">Student / Parent</TabsTrigger>
              <TabsTrigger value="admin">Staff / Admin</TabsTrigger>
            </TabsList>

            {/* Student Login */}
            <TabsContent value="student">
              <Card className="border-border/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">Student Portal</CardTitle>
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

            {/* Admin/Staff Login */}
            <TabsContent value="admin">
              <Card className="border-border/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">Staff Portal</CardTitle>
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
        </motion.div>
      </div>
    </div>
  )
}
