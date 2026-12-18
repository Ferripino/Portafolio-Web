import { createCms } from 'v0-cms'
import config from '../../v0-cms.config'
import type { Project } from '@/types'
import { orderProjects } from './projects'

const cms = createCms({ config })

export async function getProjects(): Promise<Project[]> {
  const entries = await cms.getEntries('projects')
  const projects = entries
    .filter((entry) => entry.data.status === 'published')
    .map(({ slug, data }) => ({
      slug,
      title: data.title,
      description: data.description,
      technologies: data.technologies,
      highlights: data.highlights,
      href: data.href,
      image: data.image,
      featured: data.featured,
      order: data.order,
    }))

  return orderProjects(projects)
}
