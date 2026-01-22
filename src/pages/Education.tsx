import { motion } from 'framer-motion'
import education, { Education } from '@/data/education'
import { MotionDiv, StaggerContainer, StaggerItem } from '@/components/motion'
import { useState, useMemo } from 'react'
import {
  Search,
  GraduationCap,
  MapPin,
  Calendar,
  Clock,
  Building,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const educationKeyMap: Record<string, string> = {
  'Advanced Technician Diploma in Network Administration and Management':
    'network-diploma',
  'Professional certificate of specialization in web/mobile development':
    'sonatel-academy',
  "Bachelor's degree in Network Administration and Management":
    'bachelor-network',
  'Master in Computer Science': 'master-cs',
}

export default function EducationPage() {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState('')

  const filtered = useMemo(() => {
    const value = searchValue.trim().toLowerCase()
    if (!value) return education
    return education.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.school.toLowerCase().includes(value),
    )
  }, [searchValue])

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-2xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6'>
          <GraduationCap size={28} />
        </div>
        <h1 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4'>
          {t('education.title')}
        </h1>
        <p className='text-lg text-muted-foreground'>
          {t('education.subtitle')}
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
            placeholder={t('education.searchPlaceholder')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className='input-base pl-12'
          />
        </div>
      </MotionDiv>

      <div className='max-w-4xl mx-auto'>
        <StaggerContainer className='relative'>
          <div className='absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-border dark:via-border-dark to-transparent' />

          {filtered.map((edu, index) => (
            <StaggerItem key={index}>
              <EducationCard education={edu} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {filtered.length === 0 && (
        <MotionDiv className='text-center py-20'>
          <p className='text-muted-foreground text-lg'>
            {t('education.noResults', { query: searchValue })}
          </p>
        </MotionDiv>
      )}
    </div>
  )
}

interface EducationCardProps {
  education: Education
}

function EducationCard({ education: edu }: EducationCardProps) {
  const { t } = useTranslation()

  const getEducationName = (name: string) => {
    const key = educationKeyMap[name]
    return key ? t(`education.items.${key}.name`) : name
  }

  return (
    <div className='relative flex items-start mb-12 last:mb-0 pl-12 md:pl-20'>
      <div className='absolute left-4 md:left-8 w-4 h-4 -translate-x-1/2 rounded-full bg-accent border-4 border-background dark:border-background-dark z-10' />

      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className='card-interactive p-6 w-full'
      >
        <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4'>
          <div className='flex-1'>
            <div className='flex items-center gap-2 text-accent text-sm font-medium mb-2'>
              <Calendar size={14} />
              <span>{edu.period}</span>
            </div>
            <h3 className='text-xl font-semibold mb-2'>
              {getEducationName(edu.name)}
            </h3>
            <div className='flex items-center gap-2 text-muted-foreground'>
              <Building size={16} />
              <span className='font-medium'>{edu.school}</span>
            </div>
          </div>
          <div className='flex flex-col gap-2 text-sm text-muted-foreground md:text-right'>
            <div className='flex items-center gap-2 md:justify-end'>
              <MapPin size={14} />
              <span>{edu.location}</span>
            </div>
            <div className='flex items-center gap-2 md:justify-end'>
              <Clock size={14} />
              <span>{edu.duration}</span>
            </div>
          </div>
        </div>

        <div className='flex flex-wrap gap-2 mt-4'>
          {edu.techs.map((tech, techIndex) => (
            <span key={techIndex} className='badge text-xs'>
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
