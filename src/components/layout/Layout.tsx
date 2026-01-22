import Footer from './Footer'
import Header from './Header'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Suspense, lazy } from 'react'

const TechParticles = lazy(() => import('@/components/particles/TechParticles'))

export default function Layout() {
  const location = useLocation()

  return (
    <div className='min-h-screen flex flex-col noise-overlay relative'>
      <Suspense fallback={null}>
        <TechParticles />
      </Suspense>
      <Header />
      <AnimatePresence mode='wait'>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className='flex-1 pt-16 md:pt-20 relative z-10'
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
