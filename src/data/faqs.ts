export type QA = { q: string; a: string }

import { profile } from './profile'

export const FAQS: QA[] = [
  {
    q: 'What do you do?',
    a: 'I offer software development, graphic design, quality assurance and testing, and basic IT support.',
  },
  {
    q: 'What kinds of projects have you worked on?',
    a: 'I worked on TSHS-SEMS and the PAGE National Website, including responsive interfaces, role-based features, and documentation.',
  },
  {
    q: 'What are you studying?',
    a: 'I am pursuing a BS in Information Technology at Gordon College, with expected graduation in 2027.',
  },
  {
    q: 'Where are you based?',
    a: 'I am based in ' + profile.location + ' and use Philippine time (UTC+8).',
  },
  {
    q: 'What should I include in my message?',
    a: 'Tell me what you are working on, where you need help, and any timing you have in mind.',
  },
]
