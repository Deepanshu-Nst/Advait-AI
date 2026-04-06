'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import { Users, Shield, Layers } from 'lucide-react'
import TextReveal from '@/components/text-reveal'

const principles = [
  { title: 'Human-first systems' },
  { title: 'Transparent intelligence' },
  { title: 'Built for real outcomes' }
]

export default function ApproachSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Quiet, confident fade in
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.8, 1], [0.1, 1, 1, 0])
  const yOffset = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section id="approach" ref={sectionRef} className="relative w-full h-[200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 overflow-hidden border-t border-gray-900/40">
        
        <motion.div
          className="max-w-4xl mx-auto w-full relative z-10 flex flex-col justify-center h-full pt-10"
          style={{ opacity, y: yOffset }}
        >
          <div className="mb-24 flex flex-col items-center justify-center text-center">
            <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tight opacity-90 leading-tight">
              Principles over presets.
            </h3>
          </div>

          <div className="w-full max-w-2xl mx-auto relative mt-10 space-y-12">
            {principles.map((principle, index) => {
              const start = 0.1 + (index * 0.2)
              const peak = start + 0.2
              
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const itemOpacity = useTransform(scrollYProgress, [start - 0.1, peak], [0.2, 1])

              return (
                <motion.div
                  key={index}
                  className="flex flex-col md:flex-row md:items-center gap-6 group"
                  style={{ opacity: itemOpacity }}
                >
                  <span className="text-[#00D1FF] font-mono text-xl tracking-[0.2em]">0{index + 1}</span>
                  <h4 className="text-3xl md:text-5xl font-medium text-white tracking-wide transition-colors duration-500">
                    {principle.title}
                  </h4>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
