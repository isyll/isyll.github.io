import { motion } from 'framer-motion'
import socialLinks from '@/data/social-links'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const navItems = [
  { key: 'skills', link: 'skills' },
  { key: 'projects', link: 'projects' },
  { key: 'experiences', link: 'experiences' },
  { key: 'education', link: 'education' },
  { key: 'cv', link: 'cv' },
] as const

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className='border-t border-border dark:border-border-dark'>
      <div className='section-container py-16 md:py-20'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8'>
          <div className='space-y-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-foreground dark:bg-foreground-dark flex items-center justify-center'>
                <span className='text-background dark:text-background-dark font-bold text-lg'>
                  IS
                </span>
              </div>
              <span className='font-semibold text-lg'>Ibrahima Sylla</span>
            </div>
            <p className='text-muted-foreground text-sm max-w-xs'>
              {t('footer.bio')}
            </p>
          </div>

          <div className='space-y-4'>
            <h4 className='font-semibold text-sm uppercase tracking-wider text-muted-foreground'>
              {t('footer.navigation')}
            </h4>
            <ul className='space-y-2'>
              {navItems.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={`/${item.link}`}
                    className='text-sm text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark transition-colors duration-200'
                  >
                    {t(`nav.${item.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className='space-y-4'>
            <h4 className='font-semibold text-sm uppercase tracking-wider text-muted-foreground'>
              {t('footer.connect')}
            </h4>
            <div className='flex gap-3'>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  title={social.name}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className='w-10 h-10 rounded-xl border border-border dark:border-border-dark flex items-center justify-center text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark hover:border-accent/30 transition-all duration-200'
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className='divider my-8' />

        <div className='flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground'>
          <p>
            &copy; {year} Ibrahima Sylla. {t('footer.rights')}
          </p>
          <p className='flex items-center gap-1'>{t('footer.builtWith')}</p>
        </div>
      </div>
    </footer>
  )
}
