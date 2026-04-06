'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import TextReveal from '@/components/text-reveal'

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true,
  })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.05])

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="cta" ref={sectionRef} className="min-h-screen w-full flex items-center justify-center px-4 py-20 relative overflow-hidden border-t border-gray-900">
      {/* Background elements */}
      <motion.div className="absolute inset-0 -z-10 overflow-hidden" style={{ scale }}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(108, 99, 255, 0.25) 0%, rgba(108, 99, 255, 0.1) 50%, transparent 100%)',
          }}
        ></div>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 max-w-3xl mx-auto text-center"
        style={{ scale }}
      >
        <h2 className="text-5xl md:text-7xl font-bold mb-8 text-balance">
          <TextReveal
            text="Let's build something impactful"
            className="flex flex-wrap justify-center leading-tight"
            delay={0}
          />
          <br />
          <span
            style={{
              backgroundImage: 'linear-gradient(to right, #a5b4fc, #4f46e5)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              display: 'none',
            }}
          >
            impactful
          </span>
        </h2>

        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
          Ready to transform your business with intelligent systems? Let's talk about what's possible.
        </p>

        <motion.button
          className="px-10 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 text-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Work with us
        </motion.button>
      </motion.div>
    </section>
  )
}
