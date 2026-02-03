import Image from "next/image"
import { Briefcase } from "lucide-react"

export function Experience() {
  return (
    <section id="experience" className="px-6 lg:px-24 py-24 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Experience
        </h2>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

          <div className="relative pl-8 md:pl-0">
            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
              <div className="hidden md:flex md:w-1/2 md:justify-end md:pr-8">
                <span className="text-sm text-muted-foreground font-mono">
                  Present
                </span>
              </div>

              <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1 md:-translate-x-1.5 mt-1.5" />

              <div className="md:w-1/2 md:pl-8">
                <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        Deputy Head, Public Relations Team
                      </h3>
                      <p className="text-primary font-medium text-sm mb-4">
                        CodeBusters, GLA University
                      </p>
                      <ul className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1.5 text-xs">{"▸"}</span>
                          <span>Improved website UI and responsiveness</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1.5 text-xs">{"▸"}</span>
                          <span>Organized hackathons with 400+ participants</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1.5 text-xs">{"▸"}</span>
                          <span>Conducted workshops for 500+ students</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
