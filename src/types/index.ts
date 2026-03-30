export type SkillCategory = 'frontend' | 'backend' | 'tools'

export interface Skill {
  name: string
  level: number
  category: SkillCategory
}

export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  imageUrl?: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

export interface TimelineItem {
  id: string
  type: 'education' | 'work'
  title: string
  organization: string
  period: string
  description: string
}

export interface SocialLink {
  platform: string
  url: string
  icon: string
}

export interface Strength {
  icon: string
  label: string
  description: string
}
