import { ExternalLink, Github, FolderKanban } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Freelancers Portfolio",
    description:
      "Full-stack portfolio platform with login/register authentication, GitHub project submission, visitor mode, responsive UI, MongoDB storage and Express routing.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/images/freelancers-portfolio.png",
  },
  {
    title: "Fantasy Sports App",
    description:
      "Users create teams, join leagues, track real-time stats using third-party sports APIs. JWT authentication and bcrypt security with session management.",
    tech: ["React", "Node.js", "API Integration", "JWT", "MongoDB"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/images/fantasy-sports.png",
  },
  {
    title: "Recipe Finder Website",
    description:
      "Recipe browsing and submission platform using APIs with dynamic content rendering and MongoDB database.",
    tech: ["Node.js", "Express.js", "MongoDB", "EJS"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/images/recipe-finder.png",
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-6 lg:px-24 py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="aspect-video bg-secondary flex items-center justify-center relative overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <FolderKanban className="w-16 h-16 text-muted-foreground/50" />
                )}
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs font-mono"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
