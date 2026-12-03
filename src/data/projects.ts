export interface Project {
  id: string
  title: string
  category: string
  url: string
  description: string
  focus: string[]
  tech: string[]
}

export const projects: Project[] = [
  {
    id: 'hausmeister',
    title: 'hausmeister.bz',
    category: 'Business Website',
    url: 'https://hausmeister.bz',
    description:
      'A professional service website designed to present Hausmeister and cleaning services with a clear structure, responsive layout and strong local-business presentation.',
    focus: ['Clear presentation of property maintenance and cleaning services', 'Responsive layouts for service information'],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'schnell-garten',
    title: 'schnell-garten.com',
    category: 'Business Website',
    url: 'https://schnell-garten.com',
    description:
      'A modern website for a gardening and landscaping business, focused on presenting services clearly and creating a trustworthy digital presence.',
    focus: ['Clear descriptions of gardening and landscaping services', 'A trustworthy online presence for a local business'],
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'vrutok-keramik',
    title: 'vrutok-keramik.hr',
    category: 'Business Website',
    url: 'https://vrutok-keramik.hr',
    description:
      'A modern digital presence for a ceramics and tile business, combining product presentation, clean navigation and a professional visual identity.',
    focus: ['Ceramics and tile product presentation', 'Clear navigation and a consistent visual identity'],
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
]

export const profile = {
  name: 'Muhamedali Halili',
  role: 'Freelance Front-End Developer',
  email: 'halilimeti3@gmail.com',
  github: 'https://github.com/metihalili',
  location: 'North Macedonia',
}

export const skills = {
  'Front-End': ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  Tools: ['Git', 'GitHub', 'Vite', 'Supabase', 'Vercel'],
  Focus: ['Responsive Design', 'UI/UX', 'Performance', 'Animations', 'Clean Code', 'Modern Web Development'],
}
