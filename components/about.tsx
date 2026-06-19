import { Compass, Layers, Sparkles } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const highlights = [
  {
    icon: Sparkles,
    title: "User-Centered Design",
    text: "Passionate about UI/UX design and crafting digital experiences that put real users first.",
  },
  {
    icon: Compass,
    title: "Information Architecture",
    text: "Strong interest in structuring content and navigation so products feel intuitive and clear.",
  },
  {
    icon: Layers,
    title: "Software Development",
    text: "Building a foundation in programming to bring design ideas to life with working interfaces.",
  },
]

export function About() {
  return (
    <section id="about" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Designing with purpose, learning with passion"
          description="A glimpse into who I am and what drives my work as a designer and technology student."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-foreground">
              I&apos;m a <span className="font-semibold">third-year student at RITP</span>, where
              I&apos;ve maintained an academic performance of{" "}
              <span className="font-semibold text-accent">86.24%</span>.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              My passion lies in UI/UX design, user-centered design, and creating digital
              experiences that are both beautiful and functional. Alongside design, I have a strong
              interest in information architecture and software development, which helps me think
              about products holistically — from structure to interaction.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-1 lg:col-span-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <item.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
