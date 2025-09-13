"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Instagram } from "lucide-react"

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [showTypewriter, setShowTypewriter] = useState(false)

  const roles = [
    "IT Student",
    "Social Media Management",
    "UI/UX Designer",
    "AI Enthusiast",
    "Cyber Security Enthusiast",
  ]

  useEffect(() => {
    setShowTypewriter(true)
  }, [])

  useEffect(() => {
    if (!showTypewriter) return

    const currentRole = roles[currentRoleIndex]
    const typingSpeed = isDeleting ? 50 : 100
    const pauseTime = isDeleting ? 500 : 2000

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), pauseTime)
      } else if (isDeleting && displayText === "") {
        // Move to next role
        setIsDeleting(false)
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
      } else if (isDeleting) {
        // Delete character
        setDisplayText(currentRole.substring(0, displayText.length - 1))
      } else {
        // Type character
        setDisplayText(currentRole.substring(0, displayText.length + 1))
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentRoleIndex, showTypewriter, roles])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading with typewriter effect */}
          <div className="mb-8">
            <h1 className="font-display text-6xl md:text-8xl font-bold mb-4">
              <span className="text-foreground">Hi, I'm </span>
              <span className="text-primary">Vanesha</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-4">Kanafira Vanesha Putri</p>

            <div className="h-20 flex items-center justify-center">
              {showTypewriter && (
                <div className="text-2xl md:text-4xl font-semibold text-primary">
                  <span className="inline-block min-w-0">
                    {displayText}
                    <span className="animate-pulse">|</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Second-year Information Technology student at ITS with a passion for
            <span className="text-primary font-medium"> frontend development</span>,
            <span className="text-primary font-medium"> cybersecurity</span>, and
            <span className="text-primary font-medium"> machine learning</span>. Beasiswa Unggulan 2024 awardee
            committed to technical excellence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={() => scrollToSection("about")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              Learn More About Me
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
            >
              Get In Touch
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/shenaavv"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/kanafiravaneshap"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/vaneshasshen"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:vaneshakath@gmail.com"
              className="p-3 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
