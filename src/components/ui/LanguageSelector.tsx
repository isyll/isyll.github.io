import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { languages, LanguageCode } from '@/i18n'
import { cn } from '@/lib/utils'

export default function LanguageSelector() {
  const { i18n, t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Get current language, handling language variants like 'fr-FR' -> 'fr'
  const getCurrentLanguage = () => {
    const currentLang = i18n.language || 'en'
    const langCode = currentLang.split('-')[0] as LanguageCode
    return languages.find((lang) => lang.code === langCode) || languages[0]
  }

  const currentLanguage = getCurrentLanguage()

  const handleLanguageChange = (code: LanguageCode) => {
    i18n.changeLanguage(code)
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className='relative' ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='btn-ghost px-3 py-2 rounded-xl flex items-center gap-2'
        aria-label={t('header.selectLanguage')}
      >
        <span className='text-lg leading-none'>{currentLanguage.flag}</span>
        <span className='hidden sm:block text-sm font-medium'>
          {currentLanguage.code.toUpperCase()}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className='absolute right-0 top-full mt-2 min-w-[140px] py-2 rounded-xl border border-border dark:border-border-dark bg-background dark:bg-background-dark shadow-lg z-50'
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={cn(
                  'w-full px-4 py-2.5 flex items-center gap-3 text-left text-sm transition-colors duration-150',
                  lang.code === currentLanguage.code
                    ? 'bg-muted dark:bg-muted-dark text-foreground dark:text-foreground-dark'
                    : 'text-muted-foreground hover:text-foreground dark:hover:text-foreground-dark hover:bg-muted/50 dark:hover:bg-muted-dark/50',
                )}
              >
                <span className='text-lg leading-none'>{lang.flag}</span>
                <span className='font-medium'>{lang.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
