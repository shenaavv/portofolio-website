import { Card } from "@/components/ui/card"
import { Code, Shield, Brain, Users } from "lucide-react"

export function AboutSection() {
  const interests = [
    {
      icon: Code,
      title: "Frontend Development",
      description:
        "Building responsive web interfaces with HTML, CSS, and modern frameworks. Passionate about creating user-friendly digital experiences.",
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description:
        "Exploring security protocols, ethical hacking, and digital privacy protection. Active in CTF competitions and security research.",
    },
    {
      icon: Brain,
      title: "Machine Learning",
      description:
        "Diving into AI algorithms, data analysis, and intelligent system development using Python and modern ML frameworks.",
    },
    {
      icon: Users,
      title: "Leadership & Organization",
      description:
        "Active in various committees and organizations, developing teamwork, communication, and project management skills.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I'm a second-year Information Technology student at Institut Teknologi Sepuluh Nopember (ITS) with a
              strong commitment to both technical excellence and personal development. As a Beasiswa Unggulan 2024
              awardee, I actively engage in organizational activities while pursuing my passion for technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {interests.map((interest, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <interest.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground">{interest.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{interest.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Card className="p-8 bg-card border-border">
              <h3 className="font-display text-2xl font-bold mb-4 text-foreground">My Mission</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                To bridge the gap between technical innovation and practical application, building secure, intelligent,
                and user-friendly digital solutions while continuously expanding my professional network and preparing
                for the dynamic challenges of the tech industry.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
