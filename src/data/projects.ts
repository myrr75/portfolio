export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  coverImage: string
  images: string[]
  year: string
  accentColor?: string
  websiteUrl?: string
  websiteButtonAfterImage?: number
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'criatex',
    title: 'Criatex',
    subtitle: 'Брендинг · Айдентика',
    description:
      'Разработка визуальной идентичности: логотип, система фирменных элементов и носители бренда. Проект о том, как форма и цвет становятся голосом компании.',
    tags: ['Брендинг', 'Логотип', 'Айдентика'],
    coverImage: '/media/criatex-cover.png',
    images: Array.from({ length: 12 }, (_, i) => `/media/criatex${i + 1}.png`),
    year: '2024',
    websiteUrl: '/criatex-site/index.html',
    websiteButtonAfterImage: 4,
  },
  {
    id: '2',
    slug: 'tbank',
    title: 'T-Bank',
    subtitle: 'Продуктовая концепция · UI/UX',
    description:
      'Разработана замена платёжным картам — полная концепция T-Orbit. Устройство, которое оплачивает покупки, отслеживается в приложении по геолокации — как AirTag — и при этом работает как компактный брелок, удобный для повседневного ношения.',
    tags: ['UI/UX', 'Digital', 'Финтех'],
    coverImage: '/media/tbank-cover.png',
    images: Array.from({ length: 14 }, (_, i) => `/media/tbank${i + 1}.png`),
    year: '2024',
    accentColor: '#FFDD2D',
  },
  {
    id: '3',
    slug: 'tennis-v-cube',
    title: 'Тенис в кубе',
    subtitle: 'Брендинг · UI/UX',
    description:
      'Разработка фирменного стиля и мобильного приложения для клуба настольного тенниса. Энергичная айдентика и удобный интерфейс — всё, чтобы игра начиналась ещё до выхода на стол.',
    tags: ['Брендинг', 'UI/UX', 'Mobile'],
    coverImage: '/media/logoguide-cover.png',
    images: Array.from({ length: 15 }, (_, i) => `/media/logoguide${i + 1}.png`),
    year: '2025',
    accentColor: '#FF6A1A',
  },
  {
    id: '4',
    slug: 'unc-oiai',
    title: 'УНЦ ОИЯИ',
    subtitle: 'Брендинг · Командный проект',
    description:
      'Разработка айдентики для Учебно-научного центра ОИЯИ: полная концепция, логотип, SMM, шаблоны презентаций и мерч. Проект выполнен в команде из 5 человек — от идеи до единой визуальной системы.',
    tags: ['Брендинг', 'Айдентика', 'SMM'],
    coverImage: '/media/1-cover.png',
    images: [
      ...Array.from({ length: 10 }, (_, i) => `/media/${i + 1}.png`),
      ...Array.from({ length: 21 }, (_, i) => `/media/${i + 12}.png`),
      '/media/72.png',
    ],
    year: '2025',
    accentColor: '#1B5EAA',
  },
]
