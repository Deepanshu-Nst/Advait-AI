'use client'

import { useEffect } from 'react'

export default function SmoothScrollClient({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    // Dynamically import Lenis to avoid SSR issues
    const initLenis = async () => {
      const Lenis = (await import('lenis')).default
      
      const lenis = new Lenis({
        duration: 1.8,
        easing: (t: number) => {
          // Custom easeOutQuart for a heavier, controlled cinematic feel
          return 1 - Math.pow(1 - t, 4)
        },
        touchMultiplier: 2,
        wheelMultiplier: 1.0,
      })

      function raf(time: number) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      const rafId = requestAnimationFrame(raf)

      return () => {
        cancelAnimationFrame(rafId)
        lenis.destroy()
      }
    }

    const cleanup = initLenis()
    
    return () => {
      cleanup.then((fn) => fn?.())
    }
  }, [])

  return <>{children}</>
}
