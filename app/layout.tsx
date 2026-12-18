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
    images: [{ url: '/images/leadgen-showcase.png', width: 1280, height: 628, alt: 'LeadGen, proyecto destacado de Fabián Pelegrín' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/images/leadgen-showcase.png'],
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
  sameAs: ['https://github.com/Ferripino', 'https://wa.me/+5356253084', 'https://t.me/ElFerri09'],
  knowsAbout: ['Next.js', 'TypeScript', 'React', 'TailwindCSS', 'Git', 'GitHub'],
}

export const viewport: Viewport = {
  themeColor: '#090b0a',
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
