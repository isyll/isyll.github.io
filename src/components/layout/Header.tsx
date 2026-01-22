import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'
import { useDarkMode } from 'usehooks-ts'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSelector from '@/components/ui/LanguageSelector'

const navItems = [
  { key: 'skills', link: 'skills' },
  { key: 'projects', link: 'projects' },
  { key: 'experiences', link: 'experiences' },
  { key: 'education', link: 'education' },
  { key: 'cv', link: 'cv' },
] as const

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { isDarkMode } = useDarkMode()
  const [dark, setDark] = useState(isDarkMode)
  const location = useLocation()
  const { t } = useTranslation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const toggleDarkMode = () => {
    setDark(!dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark')
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'glass border-b border-border dark:border-border-dark'
            : 'bg-transparent',
        )}
      >
        <div className='section-container'>
          <div className='flex items-center justify-between h-16 md:h-20'>
            <NavLink to='/' className='flex items-center gap-3 group'>
              <div className='w-10 h-10 rounded-xl bg-foreground dark:bg-foreground-dark flex items-center justify-center transition-transform duration-300 group-hover:scale-105'>
                <span className='text-background dark:text-background-dark font-bold text-lg'>
                  IS
                </span>
              </div>
              <span className='hidden sm:block font-semibold text-lg tracking-tight'>
                Ibrahima Sylla
              </span>
            </NavLink>

            <nav className='hidden md:block'>
              <ul className='flex items-center gap-1'>
                {navItems.map((item) => (
                  <li key={item.key}>
                    <NavLink
                      to={`/${item.link}`}
                      className={({ isActive }) =>
                        cn(
                          'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                          isActive
                            ? 'bg-muted dark:bg-muted-dark text-foreground dark:text-foreground-dark'
                            : 'text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark hover:bg-muted/50 dark:hover:bg-muted-dark/50',
                        )
                      }
                    >
                      {t(`nav.${item.key}`)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className='flex items-center gap-2'>
              <LanguageSelector />

              <button
                onClick={toggleDarkMode}
                className='btn-ghost p-2.5 rounded-xl'
                aria-label={t('header.toggleDarkMode')}
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: dark ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {dark ? <Sun size={20} /> : <Moon size={20} />}
                </motion.div>
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className='btn-ghost p-2.5 rounded-xl md:hidden'
                aria-label={t('header.toggleMenu')}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='fixed inset-0 z-40 md:hidden'
          >
            <div
              className='absolute inset-0 bg-black/20 backdrop-blur-sm'
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className='absolute right-0 top-0 bottom-0 w-72 bg-background dark:bg-background-dark border-l border-border dark:border-border-dark p-6 pt-24'
            >
              <ul className='flex flex-col gap-2'>
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <NavLink
                      to={`/${item.link}`}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200',
                          isActive
                            ? 'bg-muted dark:bg-muted-dark'
                            : 'hover:bg-muted/50 dark:hover:bg-muted-dark/50',
                        )
                      }
                    >
                      {t(`nav.${item.key}`)}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
