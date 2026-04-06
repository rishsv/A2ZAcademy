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
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/25 z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070" 
            alt="Students on campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute -left-16 top-20 h-44 w-44 rounded-full bg-orange-300/40 blur-2xl float-slow" />
          <div className="absolute right-10 top-24 h-36 w-36 rounded-full bg-sky-300/35 blur-2xl pulse-glow" />
          <div className="absolute bottom-10 right-1/3 h-40 w-40 rounded-full bg-pink-300/35 blur-2xl float-slow" />
        </div>

        <div className="container px-4 md:px-6 mx-auto relative z-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col space-y-8 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="secondary" className="px-4 py-1.5 text-sm mb-6 bg-primary/15 text-primary border-primary/25">
                  🌈 Joyful Learning Starts Here
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  Big Smiles, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-500 to-sky-500">Bright Futures</span>
                </h1>
                <p className="mt-6 text-xl text-foreground/80 max-w-xl leading-relaxed">
                  We blend play, discovery, and strong academics so children grow with confidence, creativity, and kindness every single day.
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
                    Book a Campus Visit <ArrowRight size={18} />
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
              <div className="relative ml-auto w-full max-w-[520px] rounded-[2rem] border border-white/40 bg-kids-mesh p-4 shadow-2xl backdrop-blur-md">
                <div className="grid gap-4">
                  <div className="overflow-hidden rounded-2xl border border-white/40 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400"
                      alt="Children learning with teacher"
                      className="h-56 w-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border bg-background/80 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Happy Families</p>
                      <p className="mt-2 text-2xl font-bold text-foreground">2,500+</p>
                      <p className="mt-1 text-xs text-green-600">trusted community</p>
                    </div>
                    <div className="rounded-2xl border bg-background/80 p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Play Zones</p>
                      <p className="mt-2 text-2xl font-bold text-foreground">12</p>
                      <p className="mt-1 text-xs text-primary">safe & supervised</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-10 top-8 w-40 rounded-2xl border bg-background/90 p-3 shadow-xl float-slow">
                <p className="text-xs font-semibold text-muted-foreground">🎨 Activity Day</p>
                <p className="mt-1 text-sm font-bold">Every Saturday</p>
              </div>

              <div className="absolute -right-6 bottom-10 w-44 rounded-2xl border bg-primary p-4 text-primary-foreground shadow-2xl pulse-glow">
                <p className="text-xs opacity-90">Nursery Seats</p>
                <p className="mt-1 text-3xl font-extrabold">24</p>
                <p className="text-xs opacity-90">left this term</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-30 -mt-16 container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 glass-surface border border-white/60 rounded-3xl shadow-xl p-8">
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
      <section className="py-24 bg-gradient-to-b from-sky-50/70 via-orange-50/65 to-pink-50/70">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Parents Corner</h2>
              <p className="text-muted-foreground">Stories, updates, and events from our little learners</p>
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
                  <CardTitle className="line-clamp-2">Fun Learning Week: Art, Music & Storytelling</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3 text-base">
                    Join our colourful learning week where children explore painting, rhythm games, and interactive storytelling sessions.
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
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready To Begin Your Child's Joyful Journey?</h2>
            <p className="text-xl opacity-90">
              Explore a nurturing campus where every child is encouraged to learn, laugh, and shine.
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
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute -left-16 top-10 size-52 rounded-full bg-white/20 blur-2xl float-slow" />
        <div className="absolute right-12 bottom-8 size-40 rounded-full bg-orange-200/30 blur-2xl pulse-glow" />
      </section>
    </div>
  )
}
