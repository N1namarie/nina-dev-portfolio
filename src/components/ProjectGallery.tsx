
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ProjectGallery.css'

import ProjectPreview from './ProjectPreview'
import MiniSitePreview from './MiniSitePreview'
import { caseStudies } from '../data/caseStudies'

type Category = 'All' | 'Platforms' | 'Websites' | 'Experiments'

type Project = {
  id: string
  number: string
  name: string
  category: Exclude<Category, 'All'>
  description: string
  technologies: string[]
  status: string
  visual: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: 'copp',
    number: '01',
    name: 'CO Print Press',
    category: 'Platforms',
    description:
      'Custom print ordering and production management. Built around the operational needs of a real print business.',
    technologies: ['Laravel', 'PHP', 'Stripe', 'Tailwind'],
    status: 'Product development',
    visual: 'print',
    featured: true,
  },
  {
    id: 'runthe',
    number: '02',
    name: 'RunThe Ecosystem',
    category: 'Platforms',
    description:
      'One SaaS engine, three live products: RunTheJob, RunTheBiz and RunTheAgency. Pipelines, canvassing with storm maps, texting, time clock, money reports, AI assistant and phone apps.',
    technologies: ['Laravel', 'Livewire', 'Stripe', 'Flutter'],
    status: 'Live',
    visual: 'operations',
    featured: true,
  },
  {
    id: 'frap',
    number: '03',
    name: 'FRAP',
    category: 'Platforms',
    description:
      'A membership and business growth platform connecting community, operations, and recurring revenue.',
    technologies: ['PHP', 'MySQL', 'Stripe'],
    status: 'Product development',
    visual: 'growth',
  },
  {
    id: 'isolated',
    number: '04',
    name: 'Isolated Bodywork',
    category: 'Websites',
    description:
      'Client-focused digital experience and business management application.',
    technologies: ['Laravel', 'Filament', 'Tailwind'],
    status: 'Client project',
    visual: 'bodywork',
  },
  {
    id: 'nlcs',
    number: '05',
    name: 'NLCS',
    category: 'Websites',
    description:
      'Website, SEO and lead capture for a roofing and restoration contractor, being rebuilt off WordPress as a fast custom PHP site.',
    technologies: ['PHP', 'SEO', 'JavaScript'],
    status: 'Client project',
    visual: 'contracting',
  },
  {
    id: 'pool',
    number: '06',
    name: 'USA Pool Madness',
    category: 'Experiments',
    description:
      'An evolving digital product concept centered on competitive pool.',
    technologies: ['Product Design', 'Architecture'],
    status: 'Planning / development',
    visual: 'pool',
  },
  {
    id: 'lingo',
    number: '07',
    name: 'LingoVenture',
    category: 'Platforms',
    description:
      'Gamified, conversation-first language learning. Tagalog and Taglish first, Spanish and French next.',
    technologies: ['PHP', 'JavaScript', 'Gamification'],
    status: 'In development',
    visual: 'language',
  },
  {
    id: 'orbit',
    number: '08',
    name: 'Orbit Your Marketing',
    category: 'Platforms',
    description:
      'A marketing platform for small service businesses, with screen casting and social publishing on the way.',
    technologies: ['PHP', 'Social APIs'],
    status: 'In development',
    visual: 'orbit',
  },
  {
    id: 'elevated',
    number: '09',
    name: 'Elevated Financial',
    category: 'Websites',
    description:
      'The website for my accounting, bookkeeping, fractional CFO and tax strategy practice.',
    technologies: ['Web Design', 'SEO'],
    status: 'My business',
    visual: 'finance',
  },
  {
    id: 'motm',
    number: '10',
    name: 'Marketing Over The Moon',
    category: 'Websites',
    description:
      'My web design, development and hosting studio, home to most of the sites on this page.',
    technologies: ['PHP', 'Laravel', 'Hosting'],
    status: 'My business',
    visual: 'studio',
  },
  {
    id: 'orchid',
    number: '11',
    name: 'Midnight Orchid TC',
    category: 'Websites',
    description:
      'Name, brand, website and setup for a new real estate transaction coordination business.',
    technologies: ['Branding', 'Web Design'],
    status: 'In progress',
    visual: 'orchid',
  },
]

// Cards with a real live site show it in miniature; the rest keep their dashboard preview.
function firstLiveSite(projectId: string) {
  return caseStudies[projectId]?.liveSites?.[0]?.url
}

const filters: Category[] = [
  'All',
  'Platforms',
  'Websites',
  'Experiments',
]

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<Category>('All')

  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === 'All' || project.category === activeFilter
  )

  return (
    <section id="work" className="projects-section">
      <div className="projects-heading">
        <div>
          <p className="eyebrow">02 / SELECTED WORK</p>
          <h2>
            BUILT WITH <span>PURPOSE.</span>
          </h2>
        </div>

        <p className="projects-intro">
          Real business problems. Real product thinking.
          Software built to make complicated things work better.
        </p>
      </div>

      <div className="project-filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={
              activeFilter === filter
                ? 'project-filter active'
                : 'project-filter'
            }
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          // The whole card is one link to the case study. Bigger target, happier thumbs.
          <Link
            to={`/projects/${project.id}`}
            className={`project-card ${
              project.featured ? 'project-featured' : ''
            }`}
            key={project.id}
            aria-label={`${project.name}: view case study`}
          >
            <div className={`project-visual visual-${project.visual}`}>
              <div className="visual-grid" />
              {firstLiveSite(project.id) ? (
                <MiniSitePreview url={firstLiveSite(project.id)!} name={project.name} />
              ) : (
                <ProjectPreview projectId={project.id} />
              )}
              <span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
            </div>

            <div className="project-info">
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-bottom">
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <span className="project-link" aria-hidden="true">
                  CASE STUDY ↗
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="projects-footer">
        MORE SYSTEMS IN THE WORKS. THE BUILD NEVER REALLY STOPS.
      </p>
    </section>
  )
}
