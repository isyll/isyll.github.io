import { motion } from 'framer-motion'
import skills from '@/data/skills'
import { getAsset } from '@/data/assets'
import { MotionDiv, StaggerContainer, StaggerItem } from '@/components/motion'
import { useState, useMemo } from 'react'
import { Search, Code2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const categoryKeyMap: Record<string, string> = {
  'Programming Languages': 'programmingLanguages',
  Frontend: 'frontend',
  Backend: 'backend',
  'Mobile Development': 'mobileDevelopment',
}

export default function Skills() {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState('')

  const skillsData = useMemo(() => {
    const value = searchValue.trim().toLowerCase()
    if (!value) return skills
    return skills
      .map((skill) => ({
        ...skill,
        skills: skill.skills.filter((item) =>
          item.toLowerCase().includes(value),
        ),
      }))
      .filter((skill) => skill.skills.length > 0)
  }, [searchValue])

  const getCategoryLabel = (category: string) => {
    const key = categoryKeyMap[category]
    return key ? t(`skills.categories.${key}`) : category
  }

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-2xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6'>
          <Code2 size={28} />
        </div>
        <h1 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4'>
          {t('skills.title')}
        </h1>
        <p className='text-lg text-muted-foreground'>{t('skills.subtitle')}</p>
      </MotionDiv>

      <MotionDiv delay={0.1} className='max-w-md mx-auto mb-16'>
        <div className='relative'>
          <Search
            size={20}
            className='absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground'
          />
          <input
            type='text'
            placeholder={t('skills.searchPlaceholder')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className='input-base pl-12'
          />
        </div>
      </MotionDiv>

      <div className='space-y-16'>
        {skillsData.map((category, categoryIndex) => (
          <MotionDiv
            key={categoryIndex}
            delay={categoryIndex * 0.1}
            className='space-y-6'
          >
            <div className='flex items-center gap-4'>
              <h2 className='text-xl font-semibold whitespace-nowrap'>
                {getCategoryLabel(category.category)}
              </h2>
              <div className='h-px flex-1 bg-gradient-to-r from-border dark:from-border-dark to-transparent' />
            </div>

            <StaggerContainer className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
              {category.skills.map((skillName, skillIndex) => {
                const asset = getAsset(skillName)
                return (
                  <StaggerItem key={skillIndex}>
                    <SkillCard name={skillName} icon={asset?.url} />
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </MotionDiv>
        ))}
      </div>

      {skillsData.length === 0 && (
        <MotionDiv className='text-center py-20'>
          <p className='text-muted-foreground text-lg'>
            {t('skills.noResults', { query: searchValue })}
          </p>
        </MotionDiv>
      )}
    </div>
  )
}

interface SkillCardProps {
  name: string
  icon?: string
}

function SkillCard({ name, icon }: SkillCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className='group relative overflow-hidden'
    >
      <div className='card-interactive p-6 flex flex-col items-center gap-4 text-center h-full'>
        <div className='relative w-12 h-12 flex items-center justify-center'>
          {icon ? (
            <img
              src={icon}
              alt={name}
              className='w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110'
            />
          ) : (
            <div className='w-10 h-10 rounded-lg bg-muted dark:bg-muted-dark flex items-center justify-center'>
              <Code2 size={20} className='text-muted-foreground' />
            </div>
          )}
        </div>
        <span className='font-medium text-sm'>{name}</span>
      </div>
    </motion.div>
  )
}
