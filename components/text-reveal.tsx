'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface TextRevealProps {
  text: string
  delay?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  splitBy?: 'word' | 'character'
}

export default function TextReveal({
  text,
  delay = 0,
  className = '',
  as: Component = 'p',
  splitBy = 'word',
}: TextRevealProps) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const segments = splitBy === 'word' ? text.split(' ') : text.split('')
  const staggerDuration = splitBy === 'word' ? 0.08 : 0.02

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDuration,
        delayChildren: delay,
      },
    },
  }

  const segmentVariants = {
    hidden: {
      opacity: 0,
      y: splitBy === 'word' ? 40 : 20,
      rotateX: splitBy === 'word' ? -20 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: splitBy === 'word' ? 0.9 : 0.5,
        ease: splitBy === 'word' ? [0.16, 1, 0.3, 1] : 'easeOut',
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {segments.map((segment, i) => (
        <motion.span 
          key={i} 
          variants={segmentVariants} 
          className={splitBy === 'word' ? "inline-block mr-[0.25em]" : "inline-block"} 
          style={{ perspective: splitBy === 'word' ? '1000px' : 'none' }}
        >
          {segment === ' ' && splitBy === 'character' ? '\u00A0' : segment}
        </motion.span>
      ))}
    </motion.div>
  )
}
