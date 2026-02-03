import { Badge } from "@/components/ui/badge"

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "ReactJS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "JWT",
  "GitHub",
  "Postman",
  "Java",
  "Python",
]

export function About() {
  return (
    <section id="about" className="px-6 lg:px-24 py-24 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              {"I am a B.Tech Computer Science student at"}{" "}
              <span className="text-foreground font-medium">GLA University</span>
              {" with strong experience in full-stack web development, authentication systems, API integration, and database design."}
            </p>

            <p>
              {"I have contributed to improving my university coding club website UI and conducted web development and DSA workshops for 500+ students."}
            </p>

            <p>
              {"I'm passionate about building secure, scalable applications and continuously learning new technologies to enhance my development skills."}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
