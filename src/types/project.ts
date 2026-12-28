export type ProjectLink = {
  label: string
  href: string
}

export type ProjectImage = {
  src: string
  alt: string
}

export type CaseStudyLayout = 'feature' | 'split' | 'technical'

export type ProjectCaseStudy = {
  context: string
  contribution: string
  technicalApproach: string
  architecture: string
  decisions: string
  challenges: string
  verifiedResults: string
  layout: CaseStudyLayout
}

export type Project = {
  id: string
  title: string
  description: string
  category: string
  technologies: readonly string[]
  placeholderLabel: string
  image?: ProjectImage
  links?: readonly ProjectLink[]
  featured?: boolean
  caseStudy?: ProjectCaseStudy
}
