import { motion } from 'framer-motion'
import projects, { Project } from '@/data/projects'
import { getAsset } from '@/data/assets'
import { MotionDiv, StaggerContainer, StaggerItem } from '@/components/motion'
import { useState, useMemo } from 'react'
import {
  Search,
  FolderOpen,
  ExternalLink,
  Github,
  Calendar,
  Clock,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const projectTechs = Array.from(
  new Set<string>(projects.map((project) => project.techs).flat()),
)

export default function Projects() {
  const { slug } = useParams()

  if (slug) {
    return <ProjectPage slug={slug} />
  }

  return <ProjectsList />
}

interface ProjectPageProps {
  slug: string
}

function ProjectPage({ slug }: ProjectPageProps) {
  const { t } = useTranslation()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <Navigate to='/projects' replace />
  }

  const projectName = t(`projects.items.${slug}.name`, {
    defaultValue: project.name,
  })
  const projectDescription = t(`projects.items.${slug}.description`, {
    defaultValue: project.description,
  })

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-4xl mx-auto'>
        <h1 className='text-4xl font-bold mb-4'>{projectName}</h1>
        <p className='text-muted-foreground text-lg'>{projectDescription}</p>
      </MotionDiv>
    </div>
  )
}

function ProjectsList() {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState('')
  const [selectedTechs, setSelectedTechs] = useState<string[]>([])

  const toggleSelectedTechs = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    )
  }

  const filtered = useMemo(() => {
    const searchTerm = searchValue.trim().toLowerCase()

    return projects
      .filter((project) => {
        if (selectedTechs.length === 0) return true
        return project.techs.some((tech) => selectedTechs.includes(tech))
      })
      .filter((project) => {
        if (!searchTerm) return true
        return project.name.toLowerCase().includes(searchTerm)
      })
  }, [searchValue, selectedTechs])

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-2xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6'>
          <FolderOpen size={28} />
        </div>
        <h1 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4'>
          {t('projects.title')}
        </h1>
        <p className='text-lg text-muted-foreground'>
          {t('projects.subtitle')}
        </p>
      </MotionDiv>

      <MotionDiv delay={0.1} className='max-w-md mx-auto mb-8'>
        <div className='relative'>
          <Search
            size={20}
            className='absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground'
          />
          <input
            type='text'
            placeholder={t('projects.searchPlaceholder')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className='input-base pl-12'
          />
        </div>
      </MotionDiv>

      <MotionDiv
        delay={0.15}
        className='flex flex-wrap justify-center gap-2 mb-12'
      >
        {projectTechs.map((tech, index) => {
          const isSelected = selectedTechs.includes(tech)
          return (
            <button
              key={index}
              onClick={() => toggleSelectedTechs(tech)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                isSelected
                  ? 'bg-foreground dark:bg-foreground-dark text-background dark:text-background-dark'
                  : 'bg-muted dark:bg-muted-dark text-muted-foreground hover:bg-border dark:hover:bg-border-dark',
              )}
            >
              {tech}
            </button>
          )
        })}
      </MotionDiv>

      <StaggerContainer className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filtered.map((project, index) => (
          <StaggerItem key={index}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerContainer>

      {filtered.length === 0 && (
        <MotionDiv className='text-center py-20'>
          <p className='text-muted-foreground text-lg'>
            {t('projects.noResults')}
          </p>
        </MotionDiv>
      )}
    </div>
  )
}

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useTranslation()
  const mainTech = project.techs[0]
  const asset = useMemo(() => getAsset(mainTech), [mainTech])

  const projectName = t(`projects.items.${project.slug}.name`, {
    defaultValue: project.name,
  })
  const projectDescription = t(`projects.items.${project.slug}.description`, {
    defaultValue: project.description,
  })

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className='group h-full'
    >
      <div className='card-interactive h-full p-6 flex flex-col'>
        <div className='flex items-start justify-between mb-4'>
          <div className='w-12 h-12 rounded-xl bg-muted dark:bg-muted-dark flex items-center justify-center'>
            {asset ? (
              <img
                src={asset.url}
                alt={mainTech}
                className='w-7 h-7 object-contain'
              />
            ) : (
              <FolderOpen size={24} className='text-muted-foreground' />
            )}
          </div>
          <div className='flex gap-2'>
            <a
              href={project.githubUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='p-2 rounded-lg hover:bg-muted dark:hover:bg-muted-dark transition-colors duration-200'
            >
              <Github
                size={18}
                className='text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark'
              />
            </a>
            <button className='p-2 rounded-lg hover:bg-muted dark:hover:bg-muted-dark transition-colors duration-200'>
              <ExternalLink
                size={18}
                className='text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark'
              />
            </button>
          </div>
        </div>

        <h3 className='text-xl font-semibold mb-2 group-hover:text-accent transition-colors duration-200'>
          {projectName}
        </h3>

        <p className='text-muted-foreground text-sm leading-relaxed mb-4 flex-1'>
          {projectDescription}
        </p>

        <div className='space-y-4'>
          <div className='flex items-center gap-4 text-xs text-muted-foreground'>
            <span className='flex items-center gap-1'>
              <Calendar size={14} />
              {project.startDate}
            </span>
            <span className='flex items-center gap-1'>
              <Clock size={14} />
              {project.days} {t('common.days')}
            </span>
          </div>

          <div className='flex flex-wrap gap-2'>
            {project.techs.slice(0, 4).map((tech, index) => (
              <span key={index} className='badge text-xs'>
                {tech}
              </span>
            ))}
            {project.techs.length > 4 && (
              <span className='badge text-xs'>+{project.techs.length - 4}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
