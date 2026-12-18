import type { Project } from '../types'

export function orderProjects(projects: Project[]): Project[] {
  return [...projects].sort((first, second) => first.order - second.order)
}
