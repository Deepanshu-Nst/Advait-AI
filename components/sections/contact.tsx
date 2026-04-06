'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import TextReveal from '@/components/text-reveal'

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [120, -120])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields')
      return
    }
    
    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setSubmitted(true)
      setIsSubmitting(false)
      setFormData({ name: '', email: '', message: '' })

      // Reset submitted state after 3 seconds
      setTimeout(() => {
        setSubmitted(false)
      }, 3000)
    } catch (err) {
      setError('Failed to send message. Please try again.')
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="contact" ref={sectionRef} className="relative w-full min-h-screen bg-[#050505] pb-24 md:pb-32 pt-32">
      <div className="max-w-6xl mx-auto w-full px-4 md:px-10 relative z-10" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          
          {/* Left Side: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between"
          >
            <div>
              <TextReveal 
                text="Initialize Sequence" 
                className="text-4xl md:text-6xl font-light mb-6 tracking-wide text-white leading-tight" 
                delay={0} 
              />
              <p className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-sm leading-relaxed">
                Tell us what you want to automate.<br/>We'll design the system.
              </p>
            </div>
            
            <div className="hidden md:block">
              <p className="text-[#6C63FF] font-mono text-sm tracking-[0.2em] uppercase opacity-80 mt-10">
                SYSTEM READY // AWAITING INPUT
              </p>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col justify-center"
          >
            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-8 p-6 backdrop-blur-md bg-[#00D1FF]/5 border border-[#00D1FF]/20 text-[#00D1FF] flex items-center gap-4"
                style={{ borderRadius: '16px' }}
              >
                <div className="w-2 h-2 rounded-full bg-[#00D1FF] animate-pulse" />
                <span className="font-mono text-sm tracking-wider uppercase">Sequence Initiated</span>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-8 p-6 backdrop-blur-md bg-red-500/5 border border-red-500/20 text-red-400 font-mono text-sm tracking-wider uppercase"
                style={{ borderRadius: '16px' }}
              >
                {error}
              </motion.div>
            )}

            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-10"
            >
              {/* Input Group */}
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white font-light text-lg placeholder-gray-600 focus:outline-none focus:text-[#00D1FF] focus:drop-shadow-[0_0_8px_rgba(0,209,255,0.5)] transition-all peer"
                />
                {/* Glowing expanding underline */}
                <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] scale-x-0 origin-left transition-transform duration-500 peer-focus:scale-x-100 shadow-[0_0_10px_rgba(108,99,255,0.5)]" />
              </div>

              {/* Input Group */}
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white font-light text-lg placeholder-gray-600 focus:outline-none focus:text-[#00D1FF] focus:drop-shadow-[0_0_8px_rgba(0,209,255,0.5)] transition-all peer"
                />
                <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] scale-x-0 origin-left transition-transform duration-500 peer-focus:scale-x-100 shadow-[0_0_10px_rgba(108,99,255,0.5)]" />
              </div>

              {/* Input Group */}
              <div className="relative group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Operational Requirements..."
                  className="w-full bg-transparent border-b border-gray-800 py-4 text-white font-light text-lg placeholder-gray-600 focus:outline-none focus:text-[#00D1FF] focus:drop-shadow-[0_0_8px_rgba(0,209,255,0.5)] transition-all resize-none peer"
                />
                <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#6C63FF] to-[#00D1FF] scale-x-0 origin-left transition-transform duration-500 peer-focus:scale-x-100 shadow-[0_0_10px_rgba(108,99,255,0.5)]" />
              </div>

              {/* CTA */}
              <motion.button
                variants={itemVariants}
                type="submit"
                disabled={isSubmitting}
                className="relative overflow-hidden group inline-flex items-center justify-center px-8 py-4 mt-8 w-full md:w-auto min-w-[240px]"
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 w-full h-full border border-gray-700 transition-colors duration-500 group-hover:border-[#00D1FF]" />
                
                {/* Light Bloom background */}
                <div className="absolute inset-0 w-full h-full bg-[#6C63FF]/20 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                <div className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 blur-xl bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00D1FF]/40 to-transparent transition-opacity duration-500" />
                
                <span className={`relative z-10 font-mono text-sm tracking-[0.2em] uppercase text-gray-300 transition-colors drop-shadow-md ${isSubmitting ? 'animate-pulse text-[#00D1FF]' : 'group-hover:text-white'}`}>
                  {isSubmitting ? (
                    <span className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-[#00D1FF] rounded-full animate-bounce" />
                      TRANSMITTING...
                    </span>
                  ) : 'Deploy Request'}
                </span>
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
