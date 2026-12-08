import { profile } from '@/data/profile'

export type ProjectScreenshot = { src: string; label: string; alt: string; width: number; height: number }

export type CaseStudy = {
  id: string
  title: string
  category: string
  screenshot: ProjectScreenshot
  screenshots?: [ProjectScreenshot, ...ProjectScreenshot[]]
  role: string
  started: string
  summary: string
  highlights: { title: string; description: string }[]
}

const tshsSems: CaseStudy = {
  id: 'tshs-sems',
  title: 'TSHS-SEMS',
  category: 'Enrollment System',
  screenshot: {
    src: '/project-screenshots/tshs-sems.webp',
    label: 'Strand recommendation',
    alt: 'Tapinac Senior High School enrollment homepage with a sample ICT strand recommendation.',
    width: 1280,
    height: 760,
  },
  screenshots: [
    {
      src: '/project-screenshots/tshs sems landing.png',
      label: 'Enrollment homepage',
      alt: 'Tapinac Senior High School enrollment homepage.',
      width: 1894,
      height: 911,
    },
    {
      src: '/project-screenshots/tshs sems regi.png',
      label: 'Registration',
      alt: 'Account registration form for the enrollment system.',
      width: 1913,
      height: 911,
    },
    {
      src: '/project-screenshots/tshs sems sign in.png',
      label: 'Sign-in',
      alt: 'Account sign-in form for the enrollment system.',
      width: 1914,
      height: 912,
    },
  ],
  role: profile.role,
  started: 'January 2026',
  summary: 'An online enrollment system for incoming students at Tapinac Senior High School.',
  highlights: [
    { title: 'Design and prototyping', description: 'Created wireframes, interactive prototypes, and responsive layouts to make navigation easier.' },
    { title: 'Frontend development', description: 'Built modular frontend components to make the system easier to maintain.' },
    { title: 'Technical documentation', description: 'Wrote system architecture guides, user manuals, and setup instructions for the team.' },
  ],
}

const pageNational: CaseStudy = {
  id: 'page-national',
  title: 'PAGE National Website',
  category: 'Academic web platform',
  screenshot: {
    src: '/project-screenshots/page-national.webp',
    label: 'National homepage',
    alt: 'Philippine Association for Graduate Education homepage with its national seal and membership links.',
    width: 1280,
    height: 760,
  },
  role: profile.role,
  started: 'April 2026',
  summary: 'The association’s website for academic journals, events, and member services.',
  highlights: [
    { title: 'Role-based interfaces', description: 'Designed and developed interfaces across three user tiers and six or more pages.' },
    { title: 'Journal peer review', description: 'Built a workflow for submission, review, approval, and publication, with automated reviewer certificates and role-restricted internal messaging.' },
    { title: 'Searchable announcements', description: 'Created announcement pages with search, filtering, and date sorting using an accessible design system.' },
  ],
}

export const caseStudies = [tshsSems, pageNational]
