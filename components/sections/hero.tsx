'use client'

import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import TextReveal from '@/components/text-reveal'

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  // Mouse tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 100 }
  const mouseXSpring = useSpring(mouseX, springConfig)
  const mouseYSpring = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -1 to 1 based on screen size
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Smooth scroll transformations
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  
  // Parallax for subtitles and CTA
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 50])

  // Mouse-driven transforms
  const orbXOffset = useTransform(mouseXSpring, [-1, 1], [-30, 30])
  const orbYOffset = useTransform(mouseYSpring, [-1, 1], [-30, 30])
  const textXParallax = useTransform(mouseXSpring, [-1, 1], [-10, 10])
  const textYParallax = useTransform(mouseYSpring, [-1, 1], [-10, 10])

  return (
    <section ref={sectionRef} className="relative w-full h-[200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 overflow-hidden pointer-events-none">
        
        {/* Animated neural orb background with mouse movement */}
        <motion.div
          className="absolute inset-0 -z-10 flex items-center justify-center"
          style={{ opacity, scale: useTransform(scrollYProgress, [0, 1], [1, 1.2]), x: orbXOffset, y: orbYOffset }}
        >
          <motion.div
            className="w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[140px] opacity-40 mix-blend-screen"
            style={{
              background: 'radial-gradient(circle at center, #6C63FF 0%, #00D1FF 40%, transparent 70%)',
            }}
            animate={{
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.05, 1, 0.95, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto text-center z-10 relative pointer-events-auto flex flex-col items-center"
          style={{ y, scale, opacity, x: textXParallax }}
        >
          {/* Main heading */}
          <div className="mb-2 relative flex flex-col items-center gap-1 md:gap-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-[6rem] lg:text-[7rem] font-bold text-white leading-[1.05] tracking-tight drop-shadow-2xl"
            >
              We design AI systems
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-[6rem] lg:text-[7rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-gray-300 to-gray-600 leading-[1.05] tracking-tight"
            >
              that make decisions.
            </motion.h1>
          </div>

          {/* Subtitles with staggered reveal */}
          <motion.div className="mt-12 mb-16 flex flex-col items-center gap-2" style={{ y: yParallax }}>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="text-xl md:text-3xl font-light text-gray-500">
              Not dashboards.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="text-xl md:text-3xl font-light text-gray-500">
              Not tools.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="text-2xl md:text-4xl font-medium text-white tracking-widest uppercase mt-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              Systems.
            </motion.p>
          </motion.div>

          {/* CTA Button */}
          <motion.a
            href="#transformation"
            className="group relative inline-flex items-center justify-center px-10 py-5 rounded-full overflow-hidden"
            style={{ y: yParallax }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-[#050505] border border-[#6C63FF]/30 rounded-full z-0 transition-all duration-300 group-hover:border-[#6C63FF]"
            />
            
            {/* Hover pulse beam */}
            <motion.div
              className="absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00D1FF]/40 via-[#6C63FF]/20 to-transparent blur-md z-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            
            <span className="relative z-10 font-medium text-sm md:text-lg tracking-[0.1em] text-white transition-colors duration-300 flex items-center gap-3">
              Explore the System
              <ChevronDown className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-y-1 transition-all" />
            </span>
          </motion.a>
        </motion.div>

        {/* Cinematic Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-medium">Scroll</span>
            <div className="w-[1px] h-12 bg-gray-800 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-[#00D1FF] to-transparent"
                animate={{ top: ['-50%', '150%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
