import type {
  BackgroundItem,
  ContactItem,
  ExpertiseItem,
} from '../types/homepage'
import { publicContact } from '../config/publicContact'

export const expertiseItems: readonly ExpertiseItem[] = [
  {
    title: 'Software Engineering',
    description:
      'Building practical software solutions through clear engineering and maintainable implementation.',
    projects: ['Celta Laf.', 'CD Griferías'],
    technologyStatus: 'Technology details pending',
  },
  {
    title: 'Artificial Intelligence',
    description:
      'Applied AI work across computer vision, machine learning, and AI/RAG academic applications.',
    projects: ['Dog recognition project', 'JurisApp'],
    technologyStatus: 'Technology details pending',
  },
  {
    title: 'Data Engineering',
    description:
      'Data automation and Business Intelligence work focused on practical information workflows.',
    projects: ['Celta Laf.'],
    technologyStatus: 'Technology details pending',
  },
  {
    title: 'Full-Stack Development',
    description:
      'Full-stack application development connecting user-facing functionality with underlying software.',
    projects: ['CD Griferías'],
    technologyStatus: 'Technology details pending',
  },
] as const

export const backgroundItems: readonly BackgroundItem[] = [
  {
    label: 'Education',
    title: 'Education details pending',
    description:
      'Formal qualification status requires confirmation before it is presented.',
    status: 'Qualification pending',
  },
  {
    label: 'Professional experience',
    title: 'Project implementation details pending',
    description:
      'Implemented data automation and Business Intelligence work for Celta Laf.',
    status: 'Details pending',
  },
  {
    label: 'Certifications & recognition',
    title: 'Certification details pending',
    description:
      'Certification and recognition information will be added when confirmed.',
    status: 'Details pending',
  },
] as const

export const contactItems: readonly ContactItem[] = [
  {
    label: 'Email',
    value: publicContact.email || 'Email address pending',
    status: publicContact.email ? 'Available' : 'Pending',
    href: publicContact.email ? `mailto:${publicContact.email}` : undefined,
  },
  {
    label: 'Phone',
    value: publicContact.phone || 'Phone number pending',
    status: publicContact.phone ? 'Available' : 'Pending',
    href: publicContact.phone ? `tel:${publicContact.phone}` : undefined,
  },
  {
    label: 'LinkedIn',
    value: publicContact.linkedInUrl || 'Profile URL pending',
    status: publicContact.linkedInUrl ? 'Available' : 'Pending',
    href: publicContact.linkedInUrl || undefined,
    external: true,
  },
  {
    label: 'GitHub',
    value: publicContact.githubUrl || 'Profile URL pending',
    status: publicContact.githubUrl ? 'Available' : 'Pending',
    href: publicContact.githubUrl || undefined,
    external: true,
  },
  {
    label: 'CV',
    value: publicContact.cvUrl || 'CV file pending',
    status: publicContact.cvUrl ? 'Available' : 'Soon',
    href: publicContact.cvUrl || undefined,
    external: publicContact.cvUrl?.startsWith('http') === true,
  },
] as const
