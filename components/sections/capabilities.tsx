'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import { Brain, Zap, BarChart3, Palette, Code2, ArrowRight } from 'lucide-react'
import TextReveal from '@/components/text-reveal'

const capabilities = [
  { title: "AI Systems", desc: "Built for real-world complexity" },
  { title: "Automation", desc: "From repetitive tasks to autonomous workflows" },
  { title: "Intelligence", desc: "Predict, decide, optimize" },
  { title: "Interfaces", desc: "Human-centered AI experiences" }
]

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  return (
    <section id="capabilities" ref={sectionRef} className="relative w-full h-[400vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background base */}
        <div className="absolute inset-0 bg-black z-0" />

        {capabilities.map((cap, index) => {
          // Calculate activation windows
          const start = index * 0.25
          const peak = start + 0.125
          const end = start + 0.25

          // First item starts fully visible at scroll 0
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(
            scrollYProgress, 
            index === 0 ? [0, peak, end] : [start, peak, end], 
            index === 0 ? [1, 1, 0] : [0, 1, 0]
          )

          // eslint-disable-next-line react-hooks/rules-of-hooks
          const scale = useTransform(
            scrollYProgress,
            index === 0 ? [0, peak, end] : [start, peak, end],
            [0.95, 1, 1.1]
          )

          // blur mechanic for true cinematic focus
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const blur = useTransform(
            scrollYProgress,
            index === 0 ? [0, peak, end] : [start, peak, end],
            ['0px', '0px', '20px']
          )

          return (
            <motion.div
              key={index}
              className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4"
              style={{ opacity, scale, filter: `blur(${blur})` } as any}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00D1FF]/10 via-transparent to-transparent pointer-events-none" />
              
              <h2 className="text-5xl sm:text-7xl md:text-[8rem] font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                {cap.title}
              </h2>
              <p className="text-xl md:text-3xl text-gray-400 font-light tracking-wide max-w-2xl drop-shadow-[0_0_15px_rgba(0,0,0,1)]">
                {cap.desc}
              </p>
            </motion.div>
          )
        })}

        {/* Global progress indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
          {capabilities.map((_, i) => {
             // eslint-disable-next-line react-hooks/rules-of-hooks
             const dotOpacity = useTransform(
               scrollYProgress,
               [i * 0.25, (i * 0.25) + 0.125, (i + 1) * 0.25],
               [0.2, 1, 0.2]
             )
             return (
               <motion.div 
                 key={i} 
                 className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white transition-opacity duration-300"
                 style={{ opacity: i === 0 ? useTransform(scrollYProgress, [0, 0.125, 0.25], [1, 1, 0.2]) : dotOpacity }}
               />
             )
          })}
        </div>

      </div>
    </section>
  )
}
