import { Code2, PenTool } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { programmingSkills, uiuxSkills } from "@/lib/portfolio-data"

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="What I bring to the table"
          description="A blend of design craft and technical fundamentals."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <PenTool className="size-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">UI/UX Skills</h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {uiuxSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-accent/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Code2 className="size-5" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Programming Languages
              </h3>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {programmingSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Continuously expanding my technical toolkit to better collaborate with developers and
              prototype my own design ideas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
