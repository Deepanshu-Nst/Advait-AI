'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import TextReveal from '@/components/text-reveal'

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Headline scroll logic
  const title = "Everything is connected"
  const titleWords = title.split(" ")
  
  // The central spine draws from top to bottom
  const spineHeight = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%'])
  const pulseY = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%'])
  
  // Left side fades in first
  const leftOpacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1])
  const leftX = useTransform(scrollYProgress, [0.3, 0.4], [-20, 0])
  const leftConnectorWidth = useTransform(scrollYProgress, [0.4, 0.45], ['0px', '40px'])

  // Right side fades in second
  const rightOpacity = useTransform(scrollYProgress, [0.5, 0.6], [0, 1])
  const rightX = useTransform(scrollYProgress, [0.5, 0.6], [20, 0])
  const rightConnectorWidth = useTransform(scrollYProgress, [0.6, 0.65], ['0px', '40px'])

  return (
    <section id="philosophy" ref={sectionRef} className="relative w-full h-[300vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 overflow-hidden border-t border-gray-900/40">
        
        {/* Soft background glow */}
        <motion.div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00D1FF]/5 via-[#050505] to-transparent transition-opacity duration-1000"
          style={{ opacity: useTransform(scrollYProgress, [0.2, 0.5], [0, 1]) }}
        />

        <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col h-full pt-32">
          
          {/* Scroll-driven text reveal */}
          <div className="flex flex-wrap justify-center gap-4 text-center z-20 mb-20 bg-[#050505] pb-8">
            {titleWords.map((word, i) => {
              const start = 0.05 + (i * 0.05)
              const end = start + 0.05
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const wordOpacity = useTransform(scrollYProgress, [start, end], [0.1, 1])
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const wordBlur = useTransform(scrollYProgress, [start, end], ['8px', '0px'])
              
              return (
                <motion.span
                  key={i}
                  className="text-4xl md:text-[5rem] font-bold tracking-[0.05em] text-white leading-none"
                  style={{ opacity: wordOpacity, filter: `blur(${wordBlur})` } as any}
                >
                  {word}
                </motion.span>
              )
            })}
          </div>

          <div className="relative flex-grow flex items-center justify-center w-full">
            
            {/* The structural spine */}
            <div className="absolute left-1/2 top-0 bottom-10 w-[1px] bg-gray-900 -translate-x-1/2 z-0 hidden md:block" />
            
            {/* The active drawn spine */}
            <motion.div 
              className="absolute left-1/2 top-0 w-[1px] bg-gradient-to-b from-[#6C63FF] to-[#00D1FF] -translate-x-1/2 z-10 hidden md:block"
              style={{ height: spineHeight }}
            />

            {/* The glowing pulse moving down the spine */}
            <motion.div 
              className="absolute left-1/2 w-4 h-32 blur-[4px] bg-gradient-to-b from-transparent via-[#00D1FF] to-transparent -translate-x-1/2 z-20 hidden md:block"
              style={{ top: pulseY }}
            />

            {/* Split Content layout */}
            <div className="w-full flex flex-col md:flex-row relative max-w-5xl">
              
              {/* Left column - HUMAN */}
              <div className="w-full md:w-1/2 md:pr-24 relative flex items-center justify-end h-[40vh]">
                <motion.div 
                  className="absolute right-0 top-1/2 w-0 h-[1px] bg-[#00D1FF] hidden md:block z-20 shadow-[0_0_10px_#00D1FF]"
                  style={{ width: leftConnectorWidth }}
                />
                <motion.div style={{ opacity: leftOpacity, x: leftX }} className="text-right">
                  <h3 className="text-[#00D1FF] font-mono text-sm tracking-[0.3em] uppercase mb-6 font-bold">Human</h3>
                  <div className="flex flex-col gap-2">
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Intent.</p>
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Decisions.</p>
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Uncertainty.</p>
                  </div>
                </motion.div>
              </div>

              {/* Center explicit text */}
              <motion.div 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center"
                style={{ opacity: useTransform(scrollYProgress, [0.5, 0.6], [0, 1]) }}
              >
                <div className="bg-[#050505] px-6 py-4 border border-gray-800 rounded-full flex flex-col items-center shadow-[0_0_30px_rgba(108,99,255,0.2)]">
                  <span className="text-white font-bold tracking-widest uppercase text-sm">ADVait AI</span>
                  <span className="text-[#6C63FF] font-mono text-xs tracking-widest mt-1">Bridges both.</span>
                </div>
              </motion.div>

              {/* Right column - SYSTEM */}
              <div className="w-full md:w-1/2 md:pl-24 relative flex items-center justify-start h-[40vh] md:mt-[20vh]">
                <motion.div 
                  className="absolute left-0 top-1/2 w-0 h-[1px] bg-[#6C63FF] hidden md:block z-20 shadow-[0_0_10px_#6C63FF]"
                  style={{ width: rightConnectorWidth }}
                />
                <motion.div style={{ opacity: rightOpacity, x: rightX }} className="text-left">
                  <h3 className="text-[#6C63FF] font-mono text-sm tracking-[0.3em] uppercase mb-6 font-bold">System</h3>
                  <div className="flex flex-col gap-2">
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Data.</p>
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Logic.</p>
                    <p className="text-gray-300 text-2xl md:text-4xl font-light">Execution.</p>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
