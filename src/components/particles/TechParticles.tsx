import { useEffect, useState, useMemo } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

const techLogos = [
  '/logos/react.png',
  '/logos/typescript.png',
  '/logos/javascript.png',
  '/logos/flutter.png',
  '/logos/java.png',
  '/logos/spring-boot.png',
  '/logos/angular.png',
  '/logos/laravel.png',
  '/logos/tailwindcss.svg',
  '/logos/html5.png',
  '/logos/css3.png',
  '/logos/dart.png',
  '/logos/django.png',
  '/logos/sass.png',
  '/logos/php.png',
]

export default function TechParticles() {
  const [init, setInit] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => {
      setInit(true)
    })
  }, [])

  const options = useMemo(
    () => ({
      fullScreen: {
        enable: false,
        zIndex: 0,
      },
      fpsLimit: 120,
      particles: {
        number: {
          value: 40,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        opacity: {
          value: { min: 0.08, max: 0.18 },
          animation: {
            enable: true,
            speed: 0.8,
            sync: false,
            startValue: 'random' as const,
          },
        },
        size: {
          value: { min: 16, max: 32 },
          animation: {
            enable: true,
            speed: 2,
            sync: false,
            startValue: 'random' as const,
          },
        },
        move: {
          enable: true,
          speed: { min: 0.4, max: 1.2 },
          direction: 'none' as const,
          random: true,
          straight: false,
          outModes: {
            default: 'bounce' as const,
          },
          attract: {
            enable: false,
          },
        },
        rotate: {
          value: { min: 0, max: 360 },
          direction: 'random' as const,
          animation: {
            enable: true,
            speed: { min: 2, max: 6 },
            sync: false,
          },
        },
        tilt: {
          enable: true,
          value: { min: 0, max: 20 },
          direction: 'random' as const,
          animation: {
            enable: true,
            speed: 3,
            sync: false,
          },
        },
        wobble: {
          enable: true,
          distance: 8,
          speed: 4,
        },
        shape: {
          type: 'image',
          options: {
            image: techLogos.map((src) => ({
              src,
              width: 64,
              height: 64,
            })),
          },
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'bubble' as const,
          },
          onClick: {
            enable: false,
          },
        },
        modes: {
          bubble: {
            distance: 150,
            size: 40,
            duration: 0.4,
            opacity: 0.25,
          },
        },
      },
      detectRetina: true,
      background: {
        color: 'transparent',
      },
    }),
    [],
  )

  if (!init) return null

  return (
    <Particles
      id='tech-particles'
      className='absolute inset-0 w-full h-full pointer-events-none'
      options={options}
    />
  )
}
