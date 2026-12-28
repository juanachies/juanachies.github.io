import type { Project } from '../types/project'

export const projects: readonly Project[] = [
  {
    id: 'celta-laf',
    title: 'Data Automation & Business Intelligence — Celta Laf.',
    description:
      'Data automation and Business Intelligence work for Celta Laf.',
    category: 'Data Automation & Business Intelligence',
    technologies: [],
    placeholderLabel: 'Celta Laf. / Data & BI',
    featured: true,
    caseStudy: {
      context: 'Evidence pending — supplied project context is limited.',
      contribution:
        'Implemented data automation and Business Intelligence work for Celta Laf.',
      technicalApproach: 'Evidence pending.',
      architecture: 'Evidence pending.',
      decisions: 'Evidence pending.',
      challenges: 'Evidence pending.',
      verifiedResults: 'No verified results supplied.',
      layout: 'feature',
    },
  },
  {
    id: 'dog-recognition',
    title: 'Computer Vision & Image Retrieval — dog recognition project.',
    description:
      'Computer Vision and image retrieval project focused on dog recognition.',
    category: 'Computer Vision & Image Retrieval',
    technologies: [],
    placeholderLabel: 'Dog recognition / Computer Vision',
    caseStudy: {
      context:
        'Computer Vision and image retrieval project focused on dog recognition.',
      contribution: 'Evidence pending.',
      technicalApproach: 'Evidence pending.',
      architecture: 'Evidence pending.',
      decisions: 'Evidence pending.',
      challenges: 'Evidence pending.',
      verifiedResults: 'No verified results supplied.',
      layout: 'technical',
    },
  },
  {
    id: 'jurisapp',
    title: 'JurisApp',
    description: 'AI-assisted legal support platform.',
    category: 'AI / RAG Academic Application',
    technologies: [],
    placeholderLabel: 'JurisApp / AI support',
    caseStudy: {
      context: 'AI-assisted legal support platform.',
      contribution: 'Evidence pending.',
      technicalApproach: 'Evidence pending.',
      architecture: 'Evidence pending.',
      decisions: 'Evidence pending.',
      challenges: 'Evidence pending.',
      verifiedResults: 'No verified results supplied.',
      layout: 'split',
    },
  },
  {
    id: 'cd-griferias',
    title: 'CD Griferías',
    description: 'Full-stack application for CD Griferías.',
    category: 'Full-stack Application',
    technologies: [],
    placeholderLabel: 'CD Griferías / Full-stack',
    caseStudy: {
      context: 'Full-stack application for CD Griferías.',
      contribution: 'Evidence pending.',
      technicalApproach: 'Evidence pending.',
      architecture: 'Evidence pending.',
      decisions: 'Evidence pending.',
      challenges: 'Evidence pending.',
      verifiedResults: 'No verified results supplied.',
      layout: 'split',
    },
  },
] as const
