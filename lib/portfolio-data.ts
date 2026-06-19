export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
]

export const uiuxSkills = [
  "Information Architecture",
  "Wireframing",
  "Prototyping",
  "User Research",
  "User Flow Design",
]

export const programmingSkills = ["C", "Java"]

export const education = [
  {
    institution: "Rajarambapu Institute of Technology Polytechnic (RITP)",
    detail: "Diploma in Technology",
    period: "Third Year — Present",
    score: "86.24%",
    description:
      "Focused on technology fundamentals, design thinking, and software development while building a strong foundation in user-centered design.",
  },
]

export type Project = {
  title: string
  description: string
  image: string
  tech: string[]
  href: string
}

export const projects: Project[] = [
  {
    title: "FoodMall Mobile App Design",
    description:
      "End-to-end mobile experience for browsing restaurants, building orders, and checking out with a clear, friendly interface.",
    image: "/projects/foodmall.png",
    tech: ["UI Design", "Prototyping", "User Flow"],
    href: "#contact",
  },
  {
    title: "Restaurant Reservation System",
    description:
      "A web dashboard concept that makes table booking effortless with a calendar-first layout and real-time availability.",
    image: "/projects/reservation.png",
    tech: ["Wireframing", "Information Architecture", "UX"],
    href: "#contact",
  },
  {
    title: "Fitness Tracking App UX Redesign",
    description:
      "Reimagined activity tracking with clear progress rings, simplified navigation, and a motivating visual language.",
    image: "/projects/fitness.png",
    tech: ["UX Redesign", "User Research", "Prototyping"],
    href: "#contact",
  },
  {
    title: "Travel Website Navigation Redesign",
    description:
      "Restructured the navigation and information architecture of a travel site to help users plan trips faster.",
    image: "/projects/travel.png",
    tech: ["Information Architecture", "UI Design", "Usability"],
    href: "#contact",
  },
]

export const achievements = [
  {
    title: "Academic Excellence",
    metric: "86.24%",
    description: "Consistent academic performance through the diploma program at RITP.",
  },
  {
    title: "Technology Student",
    metric: "3rd Year",
    description: "Third-year technology student bridging design thinking and software development.",
  },
  {
    title: "Design Work",
    metric: "4+ Projects",
    description: "UI/UX design projects and interactive prototypes spanning mobile and web.",
  },
]

export const contact = {
  email: "sharayu.sawant@example.com",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  resume: "#",
}
