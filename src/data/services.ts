import { AppWindow, ClipboardText, Code, Cpu, Desktop, Images, WifiHigh, type Icon } from '@/components/slab'

export type ServiceMark = { label: string } & ({ src: string } | { Icon: Icon })

export const services: {
  title: string
  Icon: Icon
  description: string
  skills: string[]
  marks: ServiceMark[]
}[] = [
  {
    title: 'Web Development',
    Icon: Code,
    description: 'Responsive websites and apps.',
    skills: ['Web applications', 'Frontend components', 'Feature updates'],
    marks: [
      { label: 'Google Antigravity', src: '/icons/ai/antigravity.svg' },
      { label: 'Cloudflare', src: '/icons/ai/cloudflare.svg' },
      { label: 'Supabase', src: '/icons/ai/supabase.svg' },
      { label: 'GitHub', src: '/icons/ai/github.svg' },
    ],
  },
  {
    title: 'Digital Media',
    Icon: Images,
    description: 'Digital graphics and short videos.',
    skills: ['Digital graphics', 'Image editing', 'Video editing'],
    marks: [
      { label: 'Canva', src: '/icons/canva.png' },
      { label: 'Adobe Photoshop', src: '/icons/photoshop.svg' },
      { label: 'CapCut', src: '/icons/capcut.svg' },
    ],
  },
  {
    title: 'Project Management',
    Icon: ClipboardText,
    description: 'Keep tasks and progress organized.',
    skills: ['Task planning', 'Progress tracking', 'Project documentation'],
    marks: [
      { label: 'Trello', src: '/icons/trello.svg' },
      { label: 'Google Docs', src: '/icons/google-docs.svg' },
      { label: 'Google Sheets', src: '/icons/google-sheets.svg' },
    ],
  },
  {
    title: 'IT Support',
    Icon: Desktop,
    description: 'Setup and everyday troubleshooting.',
    skills: ['Software setup', 'Device troubleshooting', 'Basic connectivity checks'],
    marks: [
      { label: 'Hardware troubleshooting', Icon: Cpu },
      { label: 'Software troubleshooting', Icon: AppWindow },
      { label: 'Network troubleshooting', Icon: WifiHigh },
    ],
  },
]
