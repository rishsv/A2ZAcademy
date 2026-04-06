"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, ShieldCheck, FileText, User, PartyPopper, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AdmissionsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // For now, mock the submission
    setTimeout(() => {
      setIsSubmitted(true)
    }, 1000)
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col min-h-screen pt-32 pb-20 items-center text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md w-full bg-background border p-10 rounded-2xl shadow-lg space-y-6">
          <div className="flex justify-center">
            <CheckCircle2 size={64} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-bold font-display">Application Received!</h2>
          <p className="text-muted-foreground text-lg">
            Thank you for applying to A2Z Academy. Our admissions team will review your application and get back to you within 3-5 business days.
          </p>
          <Button className="w-full mt-4" onClick={() => setIsSubmitted(false)}>Submit Another Application</Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary">Admissions 2027 Open</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display">Join Our Happy Learning Family</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start your child's journey with a school that values joy, curiosity, and confidence.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          <div className="bg-background rounded-3xl p-8 border-2 border-sky-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 font-display"><User className="text-primary"/> Admissions Application</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">1. Child Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" required placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" required placeholder="Doe" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Applying for Grade</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Grade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="k">Kindergarten</SelectItem>
                        <SelectItem value="1">Grade 1</SelectItem>
                        <SelectItem value="2">Grade 2</SelectItem>
                        <SelectItem value="3">Grade 3</SelectItem>
                        <SelectItem value="4">Grade 4</SelectItem>
                        <SelectItem value="5">Grade 5</SelectItem>
                        <SelectItem value="6">Grade 6</SelectItem>
                        <SelectItem value="7">Grade 7</SelectItem>
                        <SelectItem value="8">Grade 8</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2 pt-4">2. Parent / Guardian Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pFirstName">First Name</Label>
                    <Input id="pFirstName" required placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pLastName">Last Name</Label>
                    <Input id="pLastName" required placeholder="Doe" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" required placeholder="jane@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" required placeholder="(555) 000-0000" />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button type="submit" size="lg" className="w-full text-lg h-14 rounded-xl shadow-lg">Submit Application</Button>
                <p className="text-sm text-center text-muted-foreground mt-4 flex justify-center items-center gap-1">
                  <ShieldCheck size={14}/> Secure Encrypted Application
                </p>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-primary text-primary-foreground p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold font-display">Important Dates</h3>
                <ul className="space-y-4 text-primary-foreground/90 font-medium">
                  <li className="border-b border-primary-foreground/20 pb-3">
                    <span className="block text-sm opacity-80 mb-1">September 1, 2026</span>
                    Applications Open
                  </li>
                  <li className="border-b border-primary-foreground/20 pb-3">
                    <span className="block text-sm opacity-80 mb-1">January 15, 2027</span>
                    Priority Deadline
                  </li>
                  <li>
                    <span className="block text-sm opacity-80 mb-1">March 30, 2027</span>
                    Decision Notifications
                  </li>
                </ul>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FileText size={120} />
              </div>
            </div>

            <div className="bg-background border-2 border-orange-200 p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-4 font-display">Admissions Process</h3>
              <ol className="list-decimal pl-5 space-y-3 text-muted-foreground">
                <li>Submit online application</li>
                <li>Submit school transcripts</li>
                <li>Schedule a campus tour</li>
                <li>Student assessment & interview</li>
                <li>Enrollment decision</li>
              </ol>
            </div>

            <div className="bg-background border-2 border-sky-200 p-6 rounded-3xl">
              <div className="flex items-start gap-3">
                <PartyPopper className="text-primary" />
                <div>
                  <h4 className="font-bold font-display">Why Families Choose Us</h4>
                  <p className="text-sm text-muted-foreground mt-1">Warm teachers, safe campus, activity-based learning, and regular parent communication.</p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 gap-2">
                Download Prospectus <Sparkles size={14} />
              </Button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  )
}
