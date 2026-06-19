import { Award, Sparkles, TrendingUp } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { achievements } from "@/lib/portfolio-data"

const icons = [TrendingUp, Award, Sparkles]

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones so far"
          description="A snapshot of academic and design accomplishments."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-8 text-center transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="size-6" />
                </div>
                <p className="mt-5 font-heading text-3xl font-bold text-foreground">
                  {item.metric}
                </p>
                <h3 className="mt-1 text-sm font-semibold uppercase tracking-wide text-accent">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
