"use client"

import { motion } from "framer-motion"
import { BookOpen, Calculator, Globe, Paintbrush, ChevronRight, Sparkles, Music2 } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const CURRICULUM = [
  {
    title: "Language Arts",
    icon: <BookOpen className="text-primary" />,
    desc: "Developing strong reading, writing, and communication skills through classic literature and creative expression."
  },
  {
    title: "STEM Foundation",
    icon: <Calculator className="text-primary" />,
    desc: "A hands-on approach to Science, Technology, Engineering, and Mathematics, encouraging problem-solving and critical thinking."
  },
  {
    title: "Global Studies",
    icon: <Globe className="text-primary" />,
    desc: "Understanding our world through history, geography, and cultural studies to build active global citizens."
  },
  {
    title: "Fine Arts",
    icon: <Paintbrush className="text-primary" />,
    desc: "Nurturing creativity through visual arts, music, and theater performances to ensure holistic development."
  }
]

export default function AcademicsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary">Play + Learn Curriculum</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display">Learning That Feels Like Adventure</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our child-first curriculum balances literacy, numeracy, creativity, and social confidence in joyful ways.
          </p>
        </div>

        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-3xl p-8 md:p-12 shadow-sm border-2 border-sky-200 flex flex-col md:flex-row gap-8 items-center"
          >
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold font-display">Early Years (Pre-K to Grade 2)</h2>
              <p className="text-muted-foreground text-lg">
                Children learn through story circles, hands-on math tools, sensory play, and joyful classroom routines.
              </p>
              <ul className="space-y-2 mt-4 text-muted-foreground font-medium">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Phonics and speaking confidence</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Number sense with manipulatives</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Art, rhythm and movement blocks</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2070" className="object-cover w-full h-full" alt="Young children in classroom" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-3xl p-8 md:p-12 shadow-sm border-2 border-orange-200 flex flex-col md:flex-row-reverse gap-8 items-center"
          >
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold font-display">Primary Years (Grades 3 to 8)</h2>
              <p className="text-muted-foreground text-lg">
                As children grow, we deepen academics with projects, teamwork, and leadership opportunities in a supportive environment.
              </p>
              <ul className="space-y-2 mt-4 text-muted-foreground font-medium">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Project-based STEM and robotics</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Language, debate, and presentations</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Clubs, sports, and performances</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2022" className="object-cover w-full h-full" alt="Students collaborating" />
            </div>
          </motion.div>
        </div>

        <div className="mt-20">
          <h2 className="text-center text-3xl font-bold mb-10 font-display">Our Core Pillars</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {CURRICULUM.map((item, idx) => (
              <div key={idx} className="bg-background p-6 rounded-3xl border-2 border-border flex gap-4 hover:border-primary/50 transition-colors">
                <div className="p-3 bg-primary/10 rounded-xl h-fit">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border-2 border-primary/20 bg-background/80 p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold font-display">See Our Child-Centered Classrooms</h3>
              <p className="text-muted-foreground mt-1">Book a guided tour and meet our teachers.</p>
            </div>
            <Link href="/admissions">
              <Button className="rounded-full gap-2">
                Schedule a Tour <Sparkles size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
