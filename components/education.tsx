import { GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { education } from "@/lib/portfolio-data"

export function Education() {
  return (
    <section id="education" className="border-b border-border bg-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic Journey"
          description="My ongoing studies in technology, design thinking, and software development."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative border-l border-border pl-8">
            {education.map((item) => (
              <div key={item.institution} className="relative">
                <span className="absolute -left-[41px] flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background">
                  <GraduationCap className="size-4" />
                </span>

                <div className="rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-medium text-accent">{item.period}</span>
                    <span className="rounded-full bg-accent/15 px-3 py-1 text-sm font-bold text-accent">
                      {item.score}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-foreground">
                    {item.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{item.detail}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
