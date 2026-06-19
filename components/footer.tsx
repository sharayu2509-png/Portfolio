import { Briefcase, CodeXml, Mail } from "lucide-react"
import { contact } from "@/lib/portfolio-data"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-heading text-lg font-bold">
            Sharayu Shankar Sawant<span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-primary-foreground/65">
            UI/UX Design Enthusiast & Technology Student
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Mail className="size-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Briefcase className="size-4" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <CodeXml className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-6 py-5 text-center text-xs text-primary-foreground/55">
          © {new Date().getFullYear()} Sharayu Shankar Sawant. Designed & built with care.
        </p>
      </div>
    </footer>
  )
}
