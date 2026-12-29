export type ExpertiseItem = {
  title: string
  description: string
  projects: readonly string[]
  technologyStatus: string
}

export type BackgroundItem = {
  label: string
  title: string
  description: string
  status: string
}

export type ContactItem = {
  label: string
  value: string
  status: string
  href?: string
  external?: boolean
}
