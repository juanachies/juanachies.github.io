function readPublicValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export const publicContact = {
  email: readPublicValue(import.meta.env.VITE_PUBLIC_EMAIL),
  phone: readPublicValue(import.meta.env.VITE_PUBLIC_PHONE),
  linkedInUrl: readPublicValue(import.meta.env.VITE_PUBLIC_LINKEDIN_URL),
  githubUrl: readPublicValue(import.meta.env.VITE_PUBLIC_GITHUB_URL),
  cvUrl: readPublicValue(import.meta.env.VITE_PUBLIC_CV_URL),
} as const
