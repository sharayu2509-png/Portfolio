import { ArrowRight, Mail } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-primary text-primary-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-32">
        <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm font-medium text-primary-foreground/80">
          <span className="size-2 rounded-full bg-accent" />
          UI/UX Design Enthusiast & Technology Student
        </p>

        <h1 className="max-w-3xl font-heading text-4xl font-bold leading-tight text-balance sm:text-5xl md:text-6xl">
          Hi, I&apos;m Sharayu Shankar Sawant
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75 text-pretty">
          A third-year technology student at RITP with an academic record of{" "}
          <span className="font-semibold text-accent">86.24%</span>. I craft thoughtful,
          user-centered digital experiences and have a strong passion for information
          architecture and software development.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            View Portfolio
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <Mail className="size-4" />
            Contact Me
          </a>
        </div>

        <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
          <div>
            <dt className="text-sm text-primary-foreground/60">Academics</dt>
            <dd className="font-heading text-2xl font-bold text-accent">86.24%</dd>
          </div>
          <div>
            <dt className="text-sm text-primary-foreground/60">Current Year</dt>
            <dd className="font-heading text-2xl font-bold">Third</dd>
          </div>
          <div>
            <dt className="text-sm text-primary-foreground/60">Projects</dt>
            <dd className="font-heading text-2xl font-bold">4+</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
