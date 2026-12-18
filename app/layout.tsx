import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-poppins', display: 'swap' })
const siteUrl = 'https://fabian-dev-henna.vercel.app'
const pageTitle = 'Fabián Pelegrín — Desarrollador Full Stack'
const pageDescription = 'Desarrollo productos web, herramientas SaaS y experiencias digitales con foco en claridad, rendimiento y utilidad.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/' },
  keywords: ['Fabián Pelegrín', 'desarrollador full stack', 'Next.js', 'React', 'TypeScript', 'SaaS', 'desarrollo web'],
  authors: [{ name: 'Fabián Pelegrín' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Fabián Pelegrín',
    url: '/',
    title: pageTitle,
    description: pageDescription,
    images: [{ url: '/images/photo-ai-academy.webp', alt: 'Portfolio de Fabián Pelegrín' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/images/photo-ai-academy.webp'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Fabián Pelegrín',
  jobTitle: 'Desarrollador Full Stack',
  url: siteUrl,
  sameAs: ['https://wa.me/+5356253084'],
  knowsAbout: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
}

export const viewport: Viewport = {
  themeColor: '#0a0e1a',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        {children}
      </body>
    </html>
  )
}
