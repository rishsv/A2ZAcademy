"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, Calendar, ArrowRight, Award, Trophy, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const STATS = [
  { icon: <Users size={24} />, label: "Enrolled Students", value: "1,200+" },
  { icon: <Award size={24} />, label: "Certified Teachers", value: "85+" },
  { icon: <Trophy size={24} />, label: "National Awards", value: "12" },
  { icon: <BookOpen size={24} />, label: "Advanced Courses", value: "24" },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32 lg:pt-36 lg:pb-40">
        {/* Background Image / Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/40 z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070" 
            alt="Students on campus" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container px-4 md:px-6 mx-auto relative z-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col space-y-8 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="secondary" className="px-4 py-1.5 text-sm mb-6 bg-primary/20 text-primary border-primary/30">
                  ✨ Accepting Applications for 2027
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  Empowering <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Future Leaders</span>
                </h1>
                <p className="mt-6 text-xl text-foreground/80 max-w-xl leading-relaxed">
                  A2Z Academy provides a transformative educational experience that fosters critical thinking, creativity, and character development from Kindergarten through 8th Grade.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Link href="/admissions">
                  <Button size="lg" className="rounded-full px-8 h-12 shadow-lg shadow-primary/20 gap-2">
                    Apply Now <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-12 bg-background/50 backdrop-blur-md border-foreground/10 hover:bg-background/80">
                    Discover Our Campus
                  </Button>
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="relative ml-auto w-full max-w-[520px] rounded-[2rem] border border-white/30 bg-white/70 p-4 shadow-2xl backdrop-blur-md">
                <div className="grid gap-4">
                  <div className="overflow-hidden rounded-2xl border border-white/40 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400"
                      alt="Students in classroom"
                      className="h-56 w-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border bg-background/85 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Graduation Goal</p>
                      <p className="mt-2 text-2xl font-bold text-foreground">98%</p>
                      <p className="mt-1 text-xs text-green-600">+4% improvement</p>
                    </div>
                    <div className="rounded-2xl border bg-background/85 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Student Clubs</p>
                      <p className="mt-2 text-2xl font-bold text-foreground">18</p>
                      <p className="mt-1 text-xs text-primary">Arts, STEM, Sports</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-10 top-8 w-40 rounded-2xl border bg-background/90 p-3 shadow-xl">
                <p className="text-xs font-semibold text-muted-foreground">Campus Tour</p>
                <p className="mt-1 text-sm font-bold">Every Friday</p>
              </div>

              <div className="absolute -right-6 bottom-10 w-44 rounded-2xl border bg-primary p-4 text-primary-foreground shadow-2xl">
                <p className="text-xs opacity-90">Seats Remaining</p>
                <p className="mt-1 text-3xl font-extrabold">52</p>
                <p className="text-xs opacity-90">for upcoming term</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-30 -mt-16 container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-background border rounded-2xl shadow-xl p-8">
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-2 p-4">
              <div className="p-3 bg-primary/10 rounded-full text-primary mb-2">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* News & Announcements */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Latest Announcements</h2>
              <p className="text-muted-foreground">Stay updated with what's happening at A2Z Academy</p>
            </div>
            <Button variant="ghost" className="gap-2 hidden md:flex">
              View All <ArrowRight size={16} />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-background border-border/50 hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-primary mb-2 font-medium">
                    <Calendar size={16} />
                    Oct {10 + i}, 2026
                  </div>
                  <CardTitle className="line-clamp-2">Annual Science Fair & Technology Showcase</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3 text-base">
                    Join us for our annual showcase where students demonstrate their innovative projects in robotics, biology, and environmental sciences.
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready to Join Our Community?</h2>
            <p className="text-xl opacity-90">
              Take the first step towards an exceptional education. Applications are now open for the upcoming academic year.
            </p>
            <div className="flex justify-center pt-4">
              <Link href="/admissions">
                <Button size="lg" variant="secondary" className="rounded-full px-10 h-14 text-primary font-bold text-lg shadow-xl hover:scale-105 transition-transform">
                  Start Your Application
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      </section>
    </div>
  )
}
