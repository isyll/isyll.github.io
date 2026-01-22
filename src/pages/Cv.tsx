import { motion } from 'framer-motion'
import { MotionDiv } from '@/components/motion'
import { FileText, Download, ExternalLink, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Cv() {
  const { t } = useTranslation()

  const cvFiles = [
    {
      titleKey: 'cv.englishVersion',
      descriptionKey: 'cv.englishDescription',
      href: '/files/Ibrahima_Sylla_english.pdf',
      icon: Globe,
      language: 'EN',
    },
    {
      titleKey: 'cv.frenchVersion',
      descriptionKey: 'cv.frenchDescription',
      href: '/files/Ibrahima_Sylla_french.pdf',
      icon: Globe,
      language: 'FR',
    },
  ]

  return (
    <div className='section-container section-padding'>
      <MotionDiv className='max-w-2xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6'>
          <FileText size={28} />
        </div>
        <h1 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4'>
          {t('cv.title')}
        </h1>
        <p className='text-lg text-muted-foreground'>{t('cv.subtitle')}</p>
      </MotionDiv>

      <div className='max-w-2xl mx-auto grid gap-6'>
        {cvFiles.map((file, index) => (
          <MotionDiv key={index} delay={index * 0.1}>
            <motion.a
              href={file.href}
              target='_blank'
              rel='noopener noreferrer'
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              className='card-interactive p-6 flex items-center gap-6 group'
            >
              <div className='w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0'>
                <span className='text-accent font-bold text-lg'>
                  {file.language}
                </span>
              </div>

              <div className='flex-1 min-w-0'>
                <h3 className='text-lg font-semibold mb-1 group-hover:text-accent transition-colors duration-200'>
                  {t(file.titleKey)}
                </h3>
                <p className='text-muted-foreground text-sm'>
                  {t(file.descriptionKey)}
                </p>
              </div>

              <div className='flex items-center gap-2 shrink-0'>
                <span className='text-sm text-muted-foreground hidden sm:block'>
                  {t('common.viewPdf')}
                </span>
                <div className='w-10 h-10 rounded-xl bg-muted dark:bg-muted-dark flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-200'>
                  <ExternalLink
                    size={18}
                    className='text-muted-foreground group-hover:text-accent transition-colors duration-200'
                  />
                </div>
              </div>
            </motion.a>
          </MotionDiv>
        ))}
      </div>

      <MotionDiv delay={0.3} className='max-w-2xl mx-auto mt-12'>
        <div className='card-base p-8 text-center'>
          <Download size={32} className='mx-auto text-muted-foreground mb-4' />
          <h3 className='text-lg font-semibold mb-2'>
            {t('cv.differentFormat')}
          </h3>
          <p className='text-muted-foreground text-sm mb-4'>
            {t('cv.differentFormatDescription')}
          </p>
          <a
            href='mailto:isyll711@gmail.com'
            className='btn-secondary inline-flex'
          >
            {t('common.contactMe')}
          </a>
        </div>
      </MotionDiv>
    </div>
  )
}
