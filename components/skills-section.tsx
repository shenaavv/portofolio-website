import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming & Development",
      skills: ["HTML", "CSS", "Python", "C++", "Git", "GitHub"],
      color: "bg-blue-500/20 text-blue-100 border-blue-400/30",
    },
    {
      title: "Design & Creative Tools",
      skills: ["Adobe Illustrator", "Canva", "UI/UX Design", "Social Media Management"],
      color: "bg-purple-500/20 text-purple-100 border-purple-400/30",
    },
    {
      title: "Productivity & Office",
      skills: ["MS Office", "Google Workspace", "Project Management", "Documentation"],
      color: "bg-green-500/20 text-green-100 border-green-400/30",
    },
    {
      title: "Soft Skills",
      skills: ["Public Speaking", "Problem Solving", "Creative Thinking", "Teamwork", "Leadership"],
      color: "bg-red-500/20 text-red-100 border-red-400/30",
    },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              My <span className="text-primary">Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A growing toolkit developed through academic studies, organizational involvement, and hands-on project
              experience across programming, design, and leadership domains.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="mb-4">
                  <h3 className="font-semibold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className={`${category.color} hover:scale-105 transition-transform cursor-default`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="p-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <h3 className="font-display text-2xl font-bold mb-4 text-foreground">Continuous Growth</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                As an active student and GDGOC ITS member, I'm constantly learning new technologies and expanding my
                skill set through coursework, competitions, and hands-on projects in cybersecurity, machine learning,
                and web development.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
