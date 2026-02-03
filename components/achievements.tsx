import { Trophy, Code, Award } from "lucide-react"

const achievements = [
  {
    icon: Code,
    title: "300+ DSA Problems",
    description: "Solved 300+ Data Structures and Algorithms problems on LeetCode and Codeforces",
  },
  {
    icon: Trophy,
    title: "100 Days LeetCode Badge",
    description: "Earned the prestigious 100 Days LeetCode consistency badge",
  },
  {
    icon: Award,
    title: "60-Day DSA Training",
    description: "Successfully completed intensive 60-day DSA training program",
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="px-6 lg:px-24 py-24 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-12">
          Achievements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement) => {
            const Icon = achievement.icon
            return (
              <div
                key={achievement.title}
                className="group rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
