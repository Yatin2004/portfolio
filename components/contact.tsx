import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { href: "mailto:yatin@email.com", label: "Email", icon: Mail },
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
]

export function Contact() {
  return (
    <section id="contact" className="px-6 lg:px-24 py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-6">
          Contact
        </h2>
        <p className="text-2xl md:text-3xl font-semibold text-foreground mb-4 text-balance">
          {"Let's Connect"}
        </p>
        <p className="text-muted-foreground leading-relaxed mb-8">
          {"I'm open to new opportunities and collaborations. Feel free to reach out if you'd like to work together or just want to say hello."}
        </p>

        <Button asChild size="lg" className="mb-10">
          <Link href="mailto:yatin@email.com">Get In Touch</Link>
        </Button>

        <div className="flex items-center justify-center gap-8">
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              aria-label={label}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-6 lg:px-24 py-8 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Yatin Saraswat. Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
