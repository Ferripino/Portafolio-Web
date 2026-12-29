import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'LeadGen',
    description: 'SaaS B2B multiusuario que automatiza la prospección local: extrae negocios, filtra los que no tienen web propia o dependen de redes sociales y organiza los leads en un CRM. Incluye aislamiento de datos con RLS y pagos con NOWPayments.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase (PostgreSQL)'],
    href: 'https://leadgen-saas-five.vercel.app/',
    image: '/images/leadgen-real.png',
    imageAlt: 'Captura real de la página pública de LeadGen; la interfaz muestra resultados ilustrativos de prospección.',
    featured: true,
  },
  {
    title: 'Photo AI Academy',
    description: 'Plataforma educativa con contenido práctico para editar fotos desde el móvil con herramientas de IA.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'IA'],
    href: 'https://photo-ai-academy.vercel.app/',
    image: '/images/photo-ai-academy.webp',
    imageAlt: 'Captura de la portada de Photo AI Academy, curso de fotografía con el móvil e inteligencia artificial.',
  },
  {
    title: 'Landing Page - Desarrollo de Apps',
    description: 'Landing page para una empresa de desarrollo de apps, con presentación de servicios y llamada a contacto.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    href: 'https://portafolio-proyecto-1.vercel.app',
    image: '/images/landing.webp',
    imageAlt: 'Captura de la landing de Network con el encabezado «Diseño de APPS para empresas».',
  },
  {
    title: 'QR Generator',
    description: 'Generador de códigos QR que convierte una URL en un código descargable y permite compartirlo o copiar el enlace.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    href: 'https://portafolio-proyecto-3.vercel.app',
    image: '/images/qr-generator.webp',
    imageAlt: 'Captura del generador de códigos QR con un código generado a partir de una URL de ejemplo.',
  },
  {
    title: 'Latinomost',
    description: 'Plataforma inmobiliaria centrada en República Dominicana: propiedades en venta y alquiler, paquetes y blog.',
    technologies: ['React', 'CSS', 'JavaScript'],
    href: 'https://latinomost.com',
    image: '/images/latinomost.webp',
    imageAlt: 'Captura de la portada de Latinomost con propiedades destacadas en República Dominicana.',
  },
]
