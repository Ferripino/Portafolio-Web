import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-poppins' })

const siteUrl = 'https://fabian-dev-henna.vercel.app'
const siteName = 'Fabián Pelegrín'
const title = 'Fabián Pelegrín - Desarrollador Full Stack | Next.js & TypeScript'
const description = 'Portafolio de proyectos web con Next.js, React, TypeScript, Python, FastAPI y Supabase.'
const ogImage = {
  url: `${siteUrl}/images/og-portfolio.webp`,
  width: 1200,
  height: 630,
  type: 'image/webp',
  alt: 'Fabián Pelegrín, desarrollador full stack. Portafolio de proyectos web con Next.js, TypeScript, Python, FastAPI y Supabase.',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  keywords: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'desarrollador full stack', 'portfolio'],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteUrl,
    siteName,
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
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
  image: ogImage.url,
  email: 'mailto:fpelegrincardoso@gmail.com',
  sameAs: ['https://wa.me/5356253084'],
  knowsAbout: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase', 'PostgreSQL'],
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

export const viewport: Viewport = {
  themeColor: '#0a0e1a',
  colorScheme: 'dark',
}
