'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import { ArrowRight } from 'lucide-react'
import TextReveal from '@/components/text-reveal'

const architectures = [
  { step: '01', title: 'INPUT', desc: 'Data, APIs, human signals' },
  { step: '02', title: 'PROCESS', desc: 'Decision engines trained on your workflows' },
  { step: '03', title: 'OUTPUT', desc: 'Automation. Predictions. Actions.' },
  { step: '04', title: 'EVOLUTION', desc: 'Systems that learn and improve over time' },
]

export default function TransformationSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // The pulse's vertical position over the timeline (10% to 90% downwards)
  const pulseY = useTransform(scrollYProgress, [0, 1], ['10%', '90%'])

  return (
    <section id="transformation" ref={sectionRef} className="relative w-full h-[300vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 overflow-hidden border-t border-gray-900/40">
        
        {/* Background glow tied to scroll */}
        <motion.div
          className="absolute inset-0 -z-10"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.2, 0]) }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] bg-[#6C63FF] opacity-10 blur-[150px] rounded-[100%]"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col justify-center h-full">
          <motion.h2
            className="text-4xl md:text-[4rem] font-bold mb-16 text-balance tracking-widest uppercase leading-none text-gray-500 text-center"
            style={{ 
              opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.1, 1, 1, 0.0]),
              y: useTransform(scrollYProgress, [0, 0.1], [50, 0])
            }}
          >
            System Architecture
          </motion.h2>

          <div className="relative flex flex-col gap-12 lg:gap-20 py-10">
            
            {/* The Central Vertical Beam */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#00D1FF]/20 to-transparent -translate-x-1/2 z-0 shadow-[0_0_10px_rgba(0,209,255,0.2)]" />

            {/* The Pulse that drops down */}
            <motion.div 
              className="absolute left-1/2 w-6 h-32 bg-gradient-to-b from-transparent via-[#00D1FF] to-transparent blur-[8px] -translate-x-1/2 z-10"
              style={{ top: pulseY }}
            />
            <motion.div 
              className="absolute left-1/2 w-2 h-16 bg-white blur-[2px] -translate-x-1/2 z-20"
              style={{ top: pulseY, marginTop: '2rem' }} // slightly offset to center of glow
            />

            {architectures.map((item, index) => {
              // Pulse intercepts row bounds
              // Space them out 0.15 - 0.35, 0.35 - 0.55, 0.55 - 0.75, 0.75 - 0.95
              const start = 0.1 + (index * 0.2)
              const peak = start + 0.1
              
              // Left side -> starts active, fades out/blurs as pulse hits
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const leftOpacity = useTransform(scrollYProgress, [0, peak - 0.05, peak], [1, 1, 0.1])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const leftBlur = useTransform(scrollYProgress, [peak - 0.1, peak], ['0px', '8px'])

              // Right side -> starts dead, fades in + sharpens
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const rightOpacity = useTransform(scrollYProgress, [peak - 0.05, peak, peak + 0.15], [0.1, 1, 1])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const rightBlur = useTransform(scrollYProgress, [peak - 0.1, peak], ['8px', '0px'])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const rightColor = useTransform(
                scrollYProgress, 
                [peak - 0.05, peak], 
                ['rgba(148, 163, 184, 0.5)', 'rgba(255, 255, 255, 1)'] // Gray dim to Pure white
              )

              // Center Node explosion
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const nodeScale = useTransform(scrollYProgress, [peak - 0.1, peak, peak + 0.1], [1, 1.5, 1])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const nodeGlow = useTransform(scrollYProgress, [peak - 0.1, peak, peak + 0.1], [0, 1, 0.2])

              return (
                <div key={index} className="flex items-center justify-center gap-6 md:gap-12 w-full relative z-30">
                  
                  {/* Left Side (Step + Title) */}
                  <motion.div
                    className="flex-1 text-right flex flex-col items-end"
                    style={{ opacity: leftOpacity, filter: `blur(${leftBlur})` } as any}
                  >
                    <p className="text-gray-500 text-xs md:text-sm mb-1 tracking-[0.2em] uppercase font-mono">Step {item.step}</p>
                    <p className="text-2xl md:text-5xl font-semibold text-white tracking-[0.1em] uppercase">
                      {item.title}
                    </p>
                  </motion.div>

                  {/* Center Node */}
                  <div className="flex-shrink-0 relative flex items-center justify-center w-16 h-16 md:w-24 md:h-24">
                    <motion.div
                      className="absolute inset-0 bg-[#6C63FF] blur-[30px] rounded-full"
                      style={{ opacity: nodeGlow }}
                    />
                    <motion.div 
                      className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-[#050505] border border-gray-700 flex items-center justify-center relative z-10"
                      style={{ scale: nodeScale, borderColor: useTransform(scrollYProgress, [peak - 0.1, peak], ['#374151', '#00D1FF']) }}
                    >
                      <div className="w-1.5 h-1.5 bg-[#00D1FF] rounded-full" />
                    </motion.div>
                  </div>

                  {/* Right Side (Description) */}
                  <motion.div
                    className="flex-1 text-left flex flex-col items-start"
                    style={{ opacity: rightOpacity, filter: `blur(${rightBlur})` } as any}
                  >
                    <motion.p 
                      className="text-lg md:text-3xl font-light tracking-wide max-w-sm leading-relaxed"
                      style={{ color: rightColor }}
                    >
                      {item.desc}
                    </motion.p>
                  </motion.div>
                  
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
