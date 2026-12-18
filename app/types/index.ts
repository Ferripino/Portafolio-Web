export type Project = {
  slug: string
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  href?: string
  image: string
  featured: boolean
  order: number
}

export type Skill = { name: string; icon: string; color: string; textColor: string }
