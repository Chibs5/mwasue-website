import type { ImageMetadata } from 'astro'
import susan from '../assets/Susan1.jpg'
import chibwe from '../assets/chibwe.jpg'
import { site } from './site'

export const stats = [
  { number: 'Jan 2025', label: 'Established', description: 'Serving the Copperbelt' },
  { number: '70+', label: 'Events Catered', description: 'Creating memorable experiences' },
  { number: '100%', label: 'Client Satisfaction', description: 'Our commitment to quality' },
  { number: 'Fresh', label: 'Innovative Approach', description: 'Modern catering solutions' },
]

interface TeamMember {
  id: string
  name: string
  role: string
  image?: ImageMetadata
  imagePosition?: string
  bio: string
  specialties: string[]
  experience: string
  education: string
  phone: string
  email: string
}

export const team: TeamMember[] = [
  {
    id: 'susan',
    name: 'Susan Mwape',
    role: 'Founder & Head Chef',
    image: susan,
    imagePosition: '50% 30%',
    bio: 'With a passion for culinary excellence, Susan founded MWASUE Investment Limited in January 2025 with a vision to bring exceptional catering services to the Copperbelt. Her dedication to quality and innovation has quickly established MWASUE as a trusted name in the region.',
    specialties: ['Traditional Zambian Cuisine', 'International Fusion', 'Wedding Catering', 'Menu Development'],
    experience: '10+ years',
    education: 'Diploma in Nursing, Certificate in Food & Beverage Management',
    phone: '+260965994659',
    email: site.email,
  },
  {
    id: 'elizabeth',
    name: 'Elizabeth Mwape',
    role: 'Executive Chef',
    bio: 'Elizabeth brings creativity and precision to every dish. Her expertise in both local and international cuisines ensures that every meal we serve meets the highest standards of taste and presentation.',
    specialties: ['Gourmet Cooking', 'Presentation', 'Corporate Catering', 'Menu Innovation'],
    experience: '8+ years',
    education: 'Bachelors Degree in Home Economics',
    phone: '+260970445730',
    email: site.email,
  },
  {
    id: 'chibwe',
    name: 'Chibwe Musendeka',
    role: 'Catering Manager',
    image: chibwe,
    imagePosition: '50% 30%',
    bio: 'Chibwe ensures that every event runs smoothly from planning to execution. His attention to detail and excellent organizational skills make him an invaluable part of our team.',
    specialties: ['Event Planning', 'Client Relations', 'Team Coordination', 'Quality Control'],
    experience: '1+ years',
    education: 'Bachelors Degree in Software Engineering',
    phone: '+260967528035',
    email: 'chibwemusendeka@gmail.com',
  },
]

export const milestones = [
  {
    year: 'Jan 2025',
    title: 'Company Founded',
    description:
      'MWASUE Investment Limited was established on January 27th, 2025, by founder Susan Mwape with a mission to provide exceptional catering services in the Copperbelt and other regions.',
  },
  {
    year: 'Feb 2025',
    title: 'First Events Success',
    description:
      'Successfully catered our first events, establishing our reputation for quality food and reliable service in the local community.',
  },
  {
    year: 'Mar 2025',
    title: 'Team Assembly',
    description:
      'Assembled our core team of experienced professionals to ensure consistent quality and excellent service delivery.',
  },
  {
    year: 'Present',
    title: 'Growing Strong',
    description:
      "With 70+ events successfully catered, we continue to build our reputation as one of the Copperbelt's most promising catering services.",
  },
  {
    year: 'Future',
    title: 'Expansion Plans',
    description:
      'Planning to expand our services and reach more clients across the Copperbelt while maintaining our commitment to excellence.',
  },
  {
    year: 'Vision',
    title: 'Our Goal',
    description:
      'To become the most trusted and preferred catering partner in the Copperbelt region, known for quality, innovation, and exceptional service.',
  },
]
