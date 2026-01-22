import { motion } from 'framer-motion'
import socialLinks from '@/data/social-links'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { MotionDiv, StaggerContainer, StaggerItem } from '@/components/motion'
import skills from '@/data/skills'
import { getAsset } from '@/data/assets'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()
  const featuredSkills = skills.flatMap((s) => s.skills).slice(0, 8)

  return (
    <div className='min-h-[calc(100vh-5rem)]'>
      <section className='section-container section-padding'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
          <div className='space-y-8'>
            {/* <MotionDiv className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium'>
              <Sparkles size={16} />
              <span>{t('home.availableBadge')}</span>
            </MotionDiv> */}

            <div className='space-y-4'>
              <MotionDiv delay={0.1}>
                <h1 className='text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]'>
                  {t('home.greeting')}{' '}
                  <span className='text-gradient-accent'>{t('home.name')}</span>
                </h1>
              </MotionDiv>
              <MotionDiv delay={0.2}>
                <h2 className='text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground'>
                  {t('home.role')}
                </h2>
              </MotionDiv>
            </div>

            <MotionDiv delay={0.3}>
              <p className='text-lg text-muted-foreground max-w-lg leading-relaxed'>
                {t('home.bio')}
              </p>
            </MotionDiv>

            <MotionDiv
              delay={0.35}
              className='flex items-center gap-2 text-muted-foreground'
            >
              <MapPin size={18} />
              <span>{t('home.location')}</span>
            </MotionDiv>

            <MotionDiv delay={0.4} className='flex flex-wrap gap-4'>
              <NavLink to='/projects' className='btn-primary group'>
                {t('home.viewProjects')}
                <ArrowRight
                  size={18}
                  className='transition-transform duration-200 group-hover:translate-x-1'
                />
              </NavLink>
              <a
                href='/files/Ibrahima_Sylla_english.pdf'
                target='_blank'
                className='btn-secondary group'
              >
                <Download size={18} />
                {t('home.downloadCv')}
              </a>
            </MotionDiv>

            <MotionDiv delay={0.5} className='flex items-center gap-4 pt-4'>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  title={social.name}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className='text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark transition-colors duration-200'
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </MotionDiv>
          </div>

          <MotionDiv
            delay={0.3}
            className='relative hidden lg:flex justify-center'
          >
            <div className='relative'>
              <div className='absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-accent/10 rounded-3xl blur-3xl' />
              <div className='relative w-80 h-80 xl:w-96 xl:h-96 rounded-3xl border border-border dark:border-border-dark bg-card dark:bg-card-dark p-8 flex flex-col justify-center items-center gap-6'>
                <div className='w-24 h-24 rounded-2xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center'>
                  <span className='text-4xl font-bold text-white'>IS</span>
                </div>
                <div className='text-center'>
                  <h3 className='font-semibold text-xl'>Ibrahima Sylla</h3>
                  <p className='text-muted-foreground mt-1'>
                    {t('home.softwareDeveloper')}
                  </p>
                </div>
                <div className='flex gap-2'>
                  {['Java', 'Next.js', 'Flutter', 'Golang'].map((tech, i) => (
                    <span key={i} className='badge text-xs'>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>

      <section className='section-container pb-20 lg:pb-32'>
        <MotionDiv className='text-center mb-12'>
          <h3 className='text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3'>
            {t('home.technologiesTitle')}
          </h3>
        </MotionDiv>

        <StaggerContainer className='flex flex-wrap justify-center gap-3 max-w-4xl mx-auto'>
          {featuredSkills.map((skill, index) => {
            const asset = getAsset(skill)
            return (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  className='flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border dark:border-border-dark bg-card dark:bg-card-dark hover:border-accent/30 transition-all duration-200'
                >
                  {asset && (
                    <img
                      src={asset.url}
                      alt={skill}
                      className='w-5 h-5 object-contain'
                    />
                  )}
                  <span className='text-sm font-medium'>{skill}</span>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </section>

      <section className='section-container pb-20 lg:pb-32'>
        <div className='grid md:grid-cols-3 gap-6'>
          {[
            { number: '3+', label: t('home.stats.yearsExperience') },
            { number: '10+', label: t('home.stats.projectsCompleted') },
            { number: '5+', label: t('home.stats.technologiesMastered') },
          ].map((stat, index) => (
            <MotionDiv
              key={index}
              delay={index * 0.1}
              className='text-center p-8 rounded-2xl border border-border dark:border-border-dark bg-card dark:bg-card-dark'
            >
              <div className='text-4xl font-bold text-gradient-accent mb-2'>
                {stat.number}
              </div>
              <div className='text-muted-foreground'>{stat.label}</div>
            </MotionDiv>
          ))}
        </div>
      </section>
    </div>
  )
}
