import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Users, Trophy, BookOpen } from "lucide-react"

export function AchievementsSection() {
  const achievements = [
    {
      icon: Award,
      title: "Beasiswa Unggulan 2024",
      organization: "Kemendikbudristek",
      description: "Recipient of the prestigious Beasiswa Unggulan scholarship for academic excellence.",
      year: "2024",
      type: "Academic",
    },
    {
      icon: Trophy,
      title: "Outstanding Student 2023",
      organization: "East Java Governor",
      description: "Recognized as an outstanding student by the East Java Governor for exceptional performance.",
      year: "2023",
      type: "Recognition",
    },
    {
      icon: BookOpen,
      title: "Bayucaraka Internship",
      organization: "ITS UAV Research Team",
      description: "Completed internship in PR and Sponsorship at Bayucaraka ITS UAV research team.",
      year: "2024",
      type: "Internship",
    },
    {
      icon: Users,
      title: "IT Student",
      organization: "Institut Teknologi Sepuluh Nopember",
      description:
        "Second-year Information Technology student with focus on cybersecurity, machine learning, and frontend development.",
      year: "2024",
      type: "Academic",
    },
  ]

  const experiences = [
    {
      title: "GERIGI X UKM EXPO 2025 - Secretarial Staff",
      period: "Jul 2025 - Present",
      description:
        "Managing and accompanying new students during the mandatory ITS orientation program combining campus introduction and student club exhibition.",
    },
    {
      title: "A Renewal Agent 7.0 - Expert Staff of Social Media Marketing",
      period: "September 2025 - Present",
      description:
        "Expert staff handling social media marketing for IT event organized by HMIT ITS for high school and university students.",
    },
    {
      title: "INCLENATION 2025 - Staff of Mentor",
      period: "Jun 2025 - Present",
      description:
        "Mentoring new students during FTEIC orientation activities, focusing on instilling values and comprehensive faculty introduction.",
    },
  ]

  return (
    <section id="achievements" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Achievements & <span className="text-primary">Experience</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Recognition for academic excellence and active involvement in technology organizations and events.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <achievement.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg text-foreground">{achievement.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {achievement.year}
                      </Badge>
                    </div>
                    <p className="text-primary text-sm font-medium mb-2">{achievement.organization}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{achievement.description}</p>
                    <Badge variant="outline" className="mt-3 text-xs">
                      {achievement.type}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Experience Timeline */}
          <div>
            <h3 className="font-display text-2xl font-bold text-center mb-8">Recent Experience</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6 bg-card border-border">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-foreground mb-1">{exp.title}</h4>
                      <p className="text-primary text-sm font-medium mb-2">{exp.period}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
