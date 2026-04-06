import Link from "next/link"
import { ExternalLink, GraduationCap, Mail, MapPin, Phone, UserRound } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-orange-50/70 to-background">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
              <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <GraduationCap size={20} />
              </div>
              A2Z Academy
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              A happy learning space where every child plays, explores, and grows with confidence.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="flex size-9 items-center justify-center rounded-full bg-background border-2 border-orange-200 text-muted-foreground hover:text-primary hover:border-primary transition-all">FB</a>
              <a href="#" className="flex size-9 items-center justify-center rounded-full bg-background border-2 border-sky-200 text-muted-foreground hover:text-primary hover:border-primary transition-all">IG</a>
              <a href="#" className="flex size-9 items-center justify-center rounded-full bg-background border-2 border-pink-200 text-muted-foreground hover:text-primary hover:border-primary transition-all">YT</a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground tracking-tight">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/academics" className="text-muted-foreground hover:text-primary transition-colors">Academics & Curriculum</Link>
              </li>
              <li>
                <Link href="/admissions" className="text-muted-foreground hover:text-primary transition-colors">Admissions Process</Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Information</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground tracking-tight">Resources</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Student Portal</Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Parent Portal</Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Staff Intranet</Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Academic Calendar</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground tracking-tight">Contact</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin size={18} className="shrink-0 text-primary mt-0.5" />
                <span>123 Academy Blvd,<br/>Education City, ED 90210</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="shrink-0 text-primary" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="shrink-0 text-primary" />
                <span>admissions@a2zacademy.edu</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} A2Z Academy. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>

            <div className="relative group hidden md:block">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                DEVELOPED BY
                <UserRound size={14} />
              </button>
              <div className="absolute bottom-10 right-0 z-20 w-80 rounded-2xl border bg-background p-4 text-sm text-left shadow-xl opacity-0 translate-y-1 transition-all duration-200 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto">
                <p className="text-xs font-semibold tracking-wide text-primary">DEVELOPED BY</p>
                <p className="mt-2 font-semibold text-foreground">My Name: Rishwanth S V</p>
                <p className="mt-1 text-muted-foreground">Mail - rishwanthsv17@gmail.com</p>
                <a
                  href="https://www.linkedin.com/in/RishSV/"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  My LinkedIn <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden mt-3">
          <div className="rounded-xl border bg-background p-3 text-sm">
            <p className="text-xs font-semibold tracking-wide text-primary">DEVELOPED BY</p>
            <p className="mt-1 font-semibold text-foreground">My Name: Rishwanth S V</p>
            <p className="mt-1 text-muted-foreground">Mail - rishwanthsv17@gmail.com</p>
            <a
              href="https://www.linkedin.com/in/RishSV/"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-medium text-primary"
            >
              My LinkedIn <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
