import { socialLinks } from '@/data/links'

export const siteConfig = {
  url: 'https://codymaness.com',
  name: 'Cody Maness',
  role: 'Full-Stack Developer',
  location: 'Raleigh, NC',
  title: 'Cody Maness | Full-Stack Developer',
  description:
    'Full-Stack Developer with 5+ years of experience building accessible, scalable web and mobile applications.',
  shortDescription:
    'Full-Stack Developer with 5+ years of experience building engaging, accessible web and mobile applications.',
  ogImagePath: '/opengraph-image',
  extendedTitle: 'Cody Maness | Extended Work History',
  extendedDescription:
    'An extra page within my portfolio detailing past jobs worked before and during college.',
  resumeTitle: 'Cody Maness | Resume',
  resumeDescription:
    'Printable full-stack software engineering resume for Cody Maness covering work experience, technical skills, education, certifications, and selected projects.',
  sameAs: [socialLinks.GitHub, socialLinks.LinkedIn],
  employer: 'The Cigna Group',
  alumniOf: [
    {
      name: 'Middle Tennessee State University',
      url: 'https://www.mtsu.edu/',
    },
    {
      name: 'Louisiana State University - Shreveport',
      url: 'https://www.lsus.edu/',
    },
  ],
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'React Native',
    'Tailwind CSS',
    'Kotlin',
    'Swift',
    'Angular',
    'Node.js',
    'AWS',
    'Accessibility',
  ],
} as const

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImagePath}`,
    sameAs: [...siteConfig.sameAs],
    homeLocation: {
      '@type': 'Place',
      name: siteConfig.location,
    },
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.employer,
    },
    alumniOf: siteConfig.alumniOf.map((school) => ({
      '@type': 'CollegeOrUniversity',
      name: school.name,
      url: school.url,
    })),
    knowsAbout: [...siteConfig.knowsAbout],
    description: siteConfig.shortDescription,
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
