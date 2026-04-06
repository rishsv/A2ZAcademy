"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function ContactPage() {
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTimeout(() => {
      setIsSent(true)
      setTimeout(() => setIsSent(false), 5000)
    }, 1000)
  }

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary">Friendly Parent Support</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-display">Let's Talk About Your Child's Journey</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Reach out for admissions help, campus visits, fee guidance, or curriculum details.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-background border-2 border-sky-200 p-8 rounded-3xl shadow-sm space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 font-display">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Main Campus</h4>
                      <p className="text-muted-foreground">123 Academy Blvd<br />Education City, ED 90210</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-muted-foreground">(555) 123-4567</p>
                      <p className="text-sm text-muted-foreground mt-1">Mon-Fri 8am to 4pm</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Office Hours</h4>
                      <p className="text-muted-foreground">Saturday: 9am to 1pm (Admissions Desk)</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email</h4>
                      <p className="text-muted-foreground">admissions@a2zacademy.edu</p>
                      <p className="text-muted-foreground">info@a2zacademy.edu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-64 bg-muted rounded-3xl overflow-hidden border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2074" alt="Campus and students" className="w-full h-full object-cover opacity-90" />
            </div>
          </div>

          <div className="bg-background border-2 border-orange-200 rounded-3xl p-8 shadow-sm h-fit">
            <h3 className="text-2xl font-bold mb-6 font-display">Send us a Message</h3>
            
            {isSent ? (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-500/10 text-green-700 border border-green-500/20 p-6 rounded-2xl text-center">
                 <p className="font-medium">Thank you for your message!</p>
                 <p className="text-sm mt-1">We will get back to you shortly.</p>
               </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fname">First Name</Label>
                    <Input id="fname" required placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lname">Last Name</Label>
                    <Input id="lname" required placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" required placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required placeholder="How can we help?" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required placeholder="Your message here..." className="min-h-[120px]" />
                </div>

                <Button type="submit" className="w-full h-12 text-lg rounded-xl gap-2">
                  Send Message <Send size={18} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
