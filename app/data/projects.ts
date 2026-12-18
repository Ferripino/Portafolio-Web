import type { Project } from '../types'

export const projects: Project[] = [
  { title: 'LeadGen', description: 'SaaS B2B multiusuario que automatiza la prospección local: extrae negocios, filtra los que no tienen web propia o dependen de redes sociales y organiza los leads en un CRM. Incluye aislamiento de datos con RLS y pagos con NOWPayments.', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase (PostgreSQL)'], href: 'https://leadgen-saas-five.vercel.app/', image: '/images/leadgen-real.png', imageAlt: 'Captura real de la página pública de LeadGen; la interfaz muestra resultados ilustrativos de prospección.', featured: true },
  { title: 'Photo AI Academy', description: 'Plataforma educativa con inteligencia artificial para fotografía.', technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'IA'], href: 'https://photo-ai-academy.vercel.app/', image: '/images/photo-ai-academy.webp' },
  { title: 'Landing Page - Desarrollo de Apps', description: 'Landing page moderna diseñada para empresas de desarrollo, con enfoque en performance, accesibilidad y conversión de usuarios.', technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'], href: 'https://portafolio-proyecto-1.vercel.app', image: '/images/landing.webp' },
  { title: 'QR Generator', description: 'Generador de códigos QR rápido, sencillo y adaptable a cualquier dispositivo.', technologies: ['React', 'JavaScript', 'Tailwind CSS'], href: 'https://portafolio-proyecto-3.vercel.app', image: '/images/qr-generator.webp' },
  { title: 'Latinomost', description: 'Plataforma digital con una experiencia clara, moderna y enfocada en la comunidad.', technologies: ['React', 'CSS', 'JavaScript'], href: 'https://latinomost.com', image: '/images/latinomost.webp' },
]
