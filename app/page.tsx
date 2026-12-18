import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { getProjects } from './data/cms'

export default async function Home() {
  const projects = await getProjects()

  return (
    <>
      <Header />
      <main id="main-content" className="overflow-hidden">
        <Hero />
        <Projects projects={projects} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
