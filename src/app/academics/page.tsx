"use client"

import { motion } from "framer-motion"
import { BookOpen, Calculator, Globe, Paintbrush, ChevronRight } from "lucide-react"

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
    <div className="flex flex-col min-h-screen pt-24 pb-20 bg-muted/20">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary">Curriculum Excellence</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Academics & Curriculum</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our curriculum is designed to challenge, inspire, and prepare students for success in an ever-changing world.
          </p>
        </div>

        <div className="space-y-16">
          {/* Kindergarten to Elementary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-3xl p-8 md:p-12 shadow-sm border flex flex-col md:flex-row gap-8 items-center"
          >
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold">Lower School (Grades K-5)</h2>
              <p className="text-muted-foreground text-lg">
                The Lower School provides a nurturing environment where curiosity thrives. We focus on foundational skills in literacy and numeracy, while introducing students to scientific inquiry and creative expression.
              </p>
              <ul className="space-y-2 mt-4 text-muted-foreground font-medium">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Phonics & Early Reading mastery</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Hands-on elementary math</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Introduction to computing</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1546410531-bea4caaeb8eb?q=80&w=2070" className="object-cover w-full h-full" alt="Elementary Students" />
            </div>
          </motion.div>

          {/* Middle School */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-3xl p-8 md:p-12 shadow-sm border flex flex-col md:flex-row-reverse gap-8 items-center"
          >
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold">Middle School (Grades 6-8)</h2>
              <p className="text-muted-foreground text-lg">
                In Middle School, students engage in more specialized coursework designed to foster independence and analytical thinking. They begin taking elective courses and participate in project-based learning.
              </p>
              <ul className="space-y-2 mt-4 text-muted-foreground font-medium">
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Pre-Algebra and Algebra I</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Earth & Life Sciences</li>
                <li className="flex items-center gap-2"><ChevronRight size={16} className="text-primary"/> Extracurricular Clubs & Athletics</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022" className="object-cover w-full h-full" alt="Middle School Students" />
            </div>
          </motion.div>
        </div>

        {/* Subjects Grid */}
        <div className="mt-20">
          <h2 className="text-center text-3xl font-bold mb-10">Our Core Pillars</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {CURRICULUM.map((item, idx) => (
              <div key={idx} className="bg-background p-6 rounded-2xl border flex gap-4 hover:border-primary/50 transition-colors">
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
      </div>
    </div>
  )
}

function Badge({ children, className, variant }: any) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>{children}</span>
}
