export interface ServiceItem {
  index: string
  title: string
  description: string
  tags: string[]
  icon: 'code' | 'rocket' | 'palette'
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  badge: string
  image: string
  alt: string
  description: string
  tags: string[]
  url: string
  featured?: boolean
}

export interface CompetencyPillar {
  title: string
  summary: string
  stack: string[]
}

export interface PhysicsSkillItem {
  label: string
  shape: 'pill' | 'disc'
  core: boolean
}

export interface PaletteStyle {
  bg: string
  text: string
  border: string
}

export interface PhysicsPalette {
  name: string
  swatches: string[]
  styles: PaletteStyle[]
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Desenvolvimento de Sites',
    description:
      'Criação de sites institucionais, sistemas web e blogs responsivos, otimizados para performance e uma ótima experiência do usuário.',
    tags: ['React', 'PHP', 'Laravel', 'JavaScript', 'Python', 'HTML/CSS'],
    icon: 'code',
  },
  {
    index: '02',
    title: 'Criação de Landing Pages',
    description:
      'Desenvolvimento de páginas de alta conversão, focadas em capturar leads e impulsionar suas campanhas de marketing.',
    tags: ['Conversão', 'SEO', 'Performance', 'Responsivo'],
    icon: 'rocket',
  },
  {
    index: '03',
    title: 'Design Gráfico & UI/UX',
    description:
      'Criação de identidades visuais, logos e materiais gráficos que comunicam a personalidade e os valores da sua marca.',
    tags: ['Corel Draw', 'UI/UX', 'Identidade Visual'],
    icon: 'palette',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'louyse-lash',
    index: '01',
    title: 'Studio Louyse Lash Design',
    badge: 'Destaque',
    image: '/images/projeto01.jpg',
    alt: 'Studio Louyse Lash Design',
    description:
      'Criação completa da identidade visual e landing page responsiva para um studio de design de cílios, focada em conversão e experiência do usuário.',
    tags: ['HTML/CSS', 'JavaScript', 'Responsivo', 'UI/UX'],
    url: 'https://louyse-lash-design.vercel.app/',
    featured: true,
  },
  {
    id: 'fut-cria',
    index: '02',
    title: 'FUT CRIA — Sistema de Organização de Patotas',
    badge: 'Full Stack',
    image: '/images/projeto02.png',
    alt: 'FUT CRIA - Sistema de Organização de Patotas',
    description:
      'Plataforma completa para gerenciamento de torneios de futsal. Sistema full-stack com backend em Python Flask, banco de dados SQLite e interface web responsiva. Feito para fins acadêmicos.',
    tags: ['Python', 'Flask', 'SQLite', 'HTML/CSS', 'JavaScript', 'API REST'],
    url: 'https://fut-cria.vercel.app/',
  },
  {
    id: 'cc-barbearia',
    index: '03',
    title: 'C&C Barbearia',
    badge: 'Destaque',
    image: '/images/projeto03.png',
    alt: 'C&C Barbearia',
    description:
      'Criação de landing page responsiva para uma barbearia local de Arembepe.',
    tags: ['HTML/CSS', 'Tailwind CSS', 'Responsivo', 'UI/UX'],
    url: 'https://c-cbarbearia.vercel.app/',
  },
]

export const COMPETENCIES: CompetencyPillar[] = [
  {
    title: 'Desenvolvimento Frontend',
    summary: 'Interfaces rápidas, responsivas e interativas com foco em experiência do usuário.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
  },
  {
    title: 'Desenvolvimento Backend',
    summary: 'Sistemas web completos, APIs REST e modelagem de dados para produção.',
    stack: ['PHP', 'Laravel', 'Python', 'API REST'],
  },
  {
    title: 'UI/UX & Design Gráfico',
    summary: 'Identidade visual consistente e páginas orientadas a conversão.',
    stack: ['UI/UX', 'Corel Draw', 'Branding', 'SEO'],
  },
]

export const PHYSICS_SKILLS: PhysicsSkillItem[] = [
  { label: 'React', shape: 'pill', core: true },
  { label: 'PHP', shape: 'pill', core: true },
  { label: 'Laravel', shape: 'pill', core: true },
  { label: 'TypeScript', shape: 'pill', core: true },
  { label: 'Tailwind', shape: 'pill', core: true },
  { label: 'JavaScript', shape: 'pill', core: true },
  { label: 'HTML/CSS', shape: 'pill', core: true },
  { label: 'Python', shape: 'pill', core: true },
  { label: 'GSAP', shape: 'disc', core: true },
  { label: 'Three.js', shape: 'pill', core: true },
  { label: 'API REST', shape: 'pill', core: true },
  { label: 'UI/UX', shape: 'disc', core: true },
  { label: 'Flask', shape: 'disc', core: false },
  { label: 'SQLite', shape: 'pill', core: false },
  { label: 'Corel Draw', shape: 'pill', core: false },
  { label: 'Branding', shape: 'pill', core: false },
  { label: 'SEO', shape: 'disc', core: false },
  { label: 'Landing Pages', shape: 'pill', core: false },
  { label: 'Responsivo', shape: 'pill', core: false },
]

export const PHYSICS_PALETTES: PhysicsPalette[] = [
  {
    name: 'Brand Signature',
    swatches: ['#FF7A00', '#1E63A8', '#0A2A4E', '#F4F7FB'],
    styles: [
      { bg: '#FF7A00', text: '#050C18', border: '#FFA34D' },
      { bg: '#1E63A8', text: '#F4F7FB', border: '#5BA4EC' },
      { bg: '#0A2A4E', text: '#F4F7FB', border: '#2D629C' },
      { bg: '#F4F7FB', text: '#050C18', border: '#CBD5E1' },
    ],
  },
  {
    name: 'Solar Pulse',
    swatches: ['#FF5C00', '#FFB800', '#112240', '#FFF7ED'],
    styles: [
      { bg: '#FF5C00', text: '#FFFFFF', border: '#FF8C42' },
      { bg: '#FFB800', text: '#050C18', border: '#FFD65C' },
      { bg: '#112240', text: '#FFE0B2', border: '#FF7A00' },
      { bg: '#FFF7ED', text: '#7C2D12', border: '#FDBA74' },
    ],
  },
  {
    name: 'Deep Ocean',
    swatches: ['#0EA5E9', '#38BDF8', '#082F49', '#E0F2FE'],
    styles: [
      { bg: '#0EA5E9', text: '#050C18', border: '#7DD3FC' },
      { bg: '#0369A1', text: '#F0F9FF', border: '#38BDF8' },
      { bg: '#082F49', text: '#BAE6FD', border: '#0284C7' },
      { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' },
    ],
  },
  {
    name: 'Acid Studio',
    swatches: ['#A3E635', '#22D3EE', '#0F172A', '#F8FAFC'],
    styles: [
      { bg: '#A3E635', text: '#050C18', border: '#D9F99D' },
      { bg: '#22D3EE', text: '#050C18', border: '#A5F3FC' },
      { bg: '#0F172A', text: '#A3E635', border: '#475569' },
      { bg: '#F8FAFC', text: '#0F172A', border: '#CBD5E1' },
    ],
  },
  {
    name: 'Editorial Mono',
    swatches: ['#F4F7FB', '#94A3B8', '#1E293B', '#FF7A00'],
    styles: [
      { bg: '#F4F7FB', text: '#050C18', border: '#FFFFFF' },
      { bg: '#1E293B', text: '#F4F7FB', border: '#475569' },
      { bg: '#0F172A', text: '#CBD5E1', border: '#334155' },
      { bg: '#FF7A00', text: '#050C18', border: '#FF942E' },
    ],
  },
]

export const CONTACT = {
  email: 'cauavitorio787@gmail.com',
  whatsappDisplay: '(71) 98472-9609',
  whatsappUrl: 'https://wa.me/5571984729609',
  location: 'Camaçari, BA - Brasil',
  formspreeUrl: 'https://formspree.io/f/xreegreo',
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/cau%C3%A3-vit%C3%B3rio-65304a302/',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/cauavitorio.dev?igsh=MWs3enh1cnV4bzVwZg%3D%3D&utm_source=qr',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/causxz',
    },
  ],
}
