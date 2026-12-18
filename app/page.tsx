import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Reveal } from './components/Reveal'
import { Skills } from './components/Skills'
import { projects } from './data/projects'

export default function Home() { return <><Header /><main><Reveal><Hero /></Reveal><Reveal><Projects projects={projects} /></Reveal><Reveal><Skills /></Reveal><Reveal><Contact /></Reveal></main><Footer /></> }
