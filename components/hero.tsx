import React from "react"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 lg:px-24 py-20">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-12">
          <div className="flex-1">
            <p className="text-primary font-mono text-sm mb-4 tracking-wider">
              Development Trainee | Full-Stack Developer
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight text-balance">
              Yatin Saraswat
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
              I build secure, scalable full-stack web applications using HTML, CSS,
              JavaScript, Node.js and JWT authentication.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Button asChild size="lg">
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent">
                <Link href="#contact">Contact</Link>
              </Button>
            </div>

            <div className="flex flex-col gap-6">
              <nav className="flex flex-wrap gap-6">
                <NavLink href="#about">About</NavLink>
                <NavLink href="#experience">Experience</NavLink>
                <NavLink href="#projects">Projects</NavLink>
                <NavLink href="#achievements">Achievements</NavLink>
                <NavLink href="#contact">Contact</NavLink>
              </nav>

              <div className="flex items-center gap-5 pt-4">
                <SocialLink
                  href="https://github.com"
                  label="GitHub"
                  icon={<Github className="w-5 h-5" />}
                />
                <SocialLink
                  href="https://linkedin.com"
                  label="LinkedIn"
                  icon={<Linkedin className="w-5 h-5" />}
                />
                <SocialLink
                  href="mailto:yatin@email.com"
                  label="Email"
                  icon={<Mail className="w-5 h-5" />}
                />
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
                <Image
                  src="/images/profile.jpg"
                  alt="Yatin Saraswat"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
    >
      <span className="h-px w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all" />
      <span className="text-xs font-semibold uppercase tracking-widest">
        {children}
      </span>
    </Link>
  )
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string
  label: string
  icon: React.ReactNode
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors"
      aria-label={label}
    >
      {icon}
    </Link>
  )
}
