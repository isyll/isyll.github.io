import { motion } from 'framer-motion'
import experiences, { Experience } from '@/data/experiences'
import { MotionDiv, StaggerContainer, StaggerItem } from '@/components/motion'
import { useState, useMemo } from 'react'
import {
  Search,
  Briefcase,
  MapPin,
  Building2,
  Calendar,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'

const contractKeyMap: Record<string, string> = {
  'Full-time': 'fullTime',
  'Part-time': 'partTime',
  Freelance: 'freelance',
  Internship: 'internship',
}

const workModeKeyMap: Record<string, string> = {
  'On site': 'onSite',
  'Remote work': 'remote',
  Hybrid: 'hybrid',
}

export default function Experiences() {
  const { slug } = useParams()

  if (slug) {
    return <ExperiencePage slug={slug} />
  }

  return <ExperiencesList />
}

interface ExperiencePageProps {
  slug: string
}

function ExperiencePage({ slug }: ExperiencePageProps) {
  const { t } = useTranslation()
  const exp = experiences.find((item) => item.slug === slug)

  if (!exp) {
    return <Navigate to='/experiences' replace />
  }

  const expName = t(`experiences.items.${slug}.name`, {
    defaultValue: exp.name,
  })
  const expDescription = t(`experiences.items.${slug}.description`, {
    defaultValue: exp.description,
  })

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-4xl mx-auto'>
        <h1 className='text-4xl font-bold mb-4'>{expName}</h1>
        <p className='text-muted-foreground text-lg'>{expDescription}</p>
      </MotionDiv>
    </div>
  )
}

function ExperiencesList() {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState('')

  const filtered = useMemo(() => {
    const value = searchValue.trim().toLowerCase()
    if (!value) return experiences
    return experiences.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.company.toLowerCase().includes(value),
    )
  }, [searchValue])

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-2xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6'>
          <Briefcase size={28} />
        </div>
        <h1 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4'>
          {t('experiences.title')}
        </h1>
        <p className='text-lg text-muted-foreground'>
          {t('experiences.subtitle')}
        </p>
      </MotionDiv>

      <MotionDiv delay={0.1} className='max-w-md mx-auto mb-16'>
        <div className='relative'>
          <Search
            size={20}
            className='absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground'
          />
          <input
            type='text'
            placeholder={t('experiences.searchPlaceholder')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className='input-base pl-12'
          />
        </div>
      </MotionDiv>

      <div className='max-w-3xl mx-auto'>
        <StaggerContainer className='relative'>
          <div className='absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-border dark:via-border-dark to-transparent hidden sm:block' />

          {filtered.map((exp, index) => (
            <StaggerItem key={index}>
              <ExperienceCard exp={exp} index={index} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {filtered.length === 0 && (
        <MotionDiv className='text-center py-20'>
          <p className='text-muted-foreground text-lg'>
            {t('experiences.noResults', { query: searchValue })}
          </p>
        </MotionDiv>
      )}
    </div>
  )
}

interface ExperienceCardProps {
  exp: Experience
  index: number
}

function ExperienceCard({ exp, index }: ExperienceCardProps) {
  const { t } = useTranslation()
  const isLeft = index % 2 === 0

  const expName = t(`experiences.items.${exp.slug}.name`, {
    defaultValue: exp.name,
  })
  const expDescription = t(`experiences.items.${exp.slug}.description`, {
    defaultValue: exp.description,
  })

  const getContractLabel = (contract: string) => {
    const key = contractKeyMap[contract]
    return key ? t(`experiences.contracts.${key}`) : contract
  }

  const getWorkModeLabel = (workMode: string) => {
    const key = workModeKeyMap[workMode]
    return key ? t(`experiences.workModes.${key}`) : workMode
  }

  const getEndDateLabel = (endDate: string) => {
    if (endDate === 'Now') return t('experiences.now')
    return endDate
  }

  const getDurationLabel = (duration: string) => {
    if (duration === 'Still in date') return t('experiences.stillInDate')
    return duration
  }

  return (
    <div
      className={cn(
        'relative flex items-center mb-12 last:mb-0',
        'flex-col sm:flex-row',
        isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse',
      )}
    >
      <div className='absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-accent border-4 border-background dark:border-background-dark z-10 hidden sm:block' />

      <div className={cn('w-full sm:w-1/2', isLeft ? 'sm:pr-12' : 'sm:pl-12')}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className='card-interactive p-6'
        >
          <div className='flex items-start justify-between mb-4'>
            <span
              className={cn(
                'badge text-xs font-semibold',
                exp.contract === 'Full-time'
                  ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                  : exp.contract === 'Freelance'
                    ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
                    : 'bg-accent/10 text-accent',
              )}
            >
              {getContractLabel(exp.contract)}
            </span>
            <span className='text-xs text-muted-foreground'>
              {getWorkModeLabel(exp.workMode)}
            </span>
          </div>

          <h3 className='text-xl font-semibold mb-1'>{expName}</h3>

          <div className='flex items-center gap-2 text-accent mb-4'>
            <Building2 size={16} />
            <span className='font-medium'>{exp.company}</span>
          </div>

          <p className='text-muted-foreground text-sm leading-relaxed mb-4'>
            {expDescription}
          </p>

          <div className='space-y-2 text-sm text-muted-foreground mb-4'>
            <div className='flex items-center gap-2'>
              <MapPin size={14} />
              <span>{exp.location}</span>
            </div>
            <div className='flex items-center gap-2'>
              <Calendar size={14} />
              <span>
                {exp.startDate} <ArrowRight size={12} className='inline' />{' '}
                {getEndDateLabel(exp.endDate)}
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <Clock size={14} />
              <span>{getDurationLabel(exp.duration)}</span>
            </div>
          </div>

          <div className='flex flex-wrap gap-2'>
            {exp.techs.slice(0, 4).map((tech, techIndex) => (
              <span key={techIndex} className='badge text-xs'>
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className='hidden sm:block sm:w-1/2' />
    </div>
  )
}
