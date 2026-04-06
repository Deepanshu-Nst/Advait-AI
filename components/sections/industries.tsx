'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Stethoscope, BookOpen, Lightbulb } from 'lucide-react'
import TextReveal from '@/components/text-reveal'

const impacts = [
  {
    metric: '60%',
    title: 'Reduced manual operations',
    description: 'for a logistics workflow using AI agents',
  },
  {
    metric: '3x',
    title: 'Improved decision speed',
    description: 'in internal analytics systems',
  },
]

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.1, 1, 1, 0.1])
  
  return (
    <section id="industries" ref={sectionRef} className="relative w-full h-[200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 overflow-hidden border-t border-gray-900/40">
        
        <motion.div
           className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#6C63FF]/10 via-[#050505] to-[#050505]"
           style={{ opacity }}
        />

        <motion.div
          className="max-w-6xl mx-auto w-full relative z-10 flex flex-col justify-center h-full pt-10"
          style={{ opacity }}
        >
          {/* Header */}
          <div className="mb-24 flex justify-between items-end border-b border-gray-800 pb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-500 tracking-widest uppercase">
              Impact
            </h2>
          </div>

          <div className="flex flex-col gap-24 md:gap-32 w-full">
            {impacts.map((impact, index) => {
              const start = 0.1 + (index * 0.3)
              const peak = start + 0.2
              const end = peak + 0.3

              // eslint-disable-next-line react-hooks/rules-of-hooks
              const panelY = useTransform(scrollYProgress, [start - 0.1, peak], [100, 0])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const panelOpacity = useTransform(scrollYProgress, [start - 0.1, peak, end], [0.1, 1, 0.1])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const blur = useTransform(scrollYProgress, [start - 0.1, peak, end], ['10px', '0px', '10px'])

              return (
                <motion.div
                  key={index}
                  className="w-full relative flex flex-col md:flex-row items-start md:items-center gap-6"
                  style={{ y: panelY, opacity: panelOpacity, filter: `blur(${blur})` } as any}
                >
                  <div className="md:w-1/3">
                    <span className="text-[5rem] md:text-[8rem] font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] tracking-tighter leading-none">
                      {impact.metric}
                    </span>
                  </div>

                  <div className="md:w-2/3 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-5xl font-medium text-white mb-4 tracking-tight">
                      {impact.title}
                    </h3>
                    <p className="text-xl md:text-3xl text-gray-500 font-light leading-relaxed">
                      {impact.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
