"use client"

import { Target, Eye, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Where Little Minds Grow Big Dreams</h1>
          <p className="text-xl text-muted-foreground">
            A warm preschool-inspired environment built around play, safety, and joyful discovery.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24 rounded-3xl border bg-background/80 p-6 md:p-10 shadow-xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              A2Z Academy was founded with a simple yet profound belief: every child has unlimited potential waiting to be unlocked. What started as a small community school has grown into a premier K-8 institution, recognized for its innovative approach to education and unwavering commitment to character building.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              We believe in treating education as a holistic journey. Beyond the textbooks, we nurture emotional intelligence, creativity, and resilience, preparing our students not just for higher education, but for life.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative h-80 md:h-full rounded-2xl overflow-hidden shadow-xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2070" className="absolute inset-0 w-full h-full object-cover" alt="Children in classroom" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-background border-2 border-sky-200 p-8 rounded-3xl shadow-sm text-center space-y-4">
            <div className="inline-flex p-4 bg-primary/10 text-primary rounded-full mb-2">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold">Our Vision</h3>
            <p className="text-muted-foreground">To be the leading global institution that inspires intellectual curiosity and drives positive change in the world.</p>
          </div>

          <div className="bg-primary text-primary-foreground p-8 rounded-3xl shadow-lg text-center space-y-4 transform md:-translate-y-4">
            <div className="inline-flex p-4 bg-background/20 text-primary-foreground rounded-full mb-2">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="text-primary-foreground/90">To provide a rigorous, supportive, and inclusive learning environment that empowers students to achieve their highest academic and personal potential.</p>
          </div>

          <div className="bg-background border-2 border-orange-200 p-8 rounded-3xl shadow-sm text-center space-y-4">
            <div className="inline-flex p-4 bg-primary/10 text-primary rounded-full mb-2">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold">Core Values</h3>
            <p className="text-muted-foreground">Integrity, Compassion, Resilience, and Excellence. These pillars guide our daily actions and our long-term goals.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
