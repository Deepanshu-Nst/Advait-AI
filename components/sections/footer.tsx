'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
]

export default function FooterSection() {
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <footer className="w-full bg-black border-t border-gray-800 px-4 py-16">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
      >
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">ADVait AI</h3>
          <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">
            Designing systems that think, decide, and act.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center md:items-end gap-4"
        >
          <div className="flex items-center gap-6">
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  className="text-gray-600 hover:text-white transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              )
            })}
          </div>
          <p className="text-gray-600 text-xs font-mono uppercase tracking-widest">
            © 2026
          </p>
        </motion.div>
      </motion.div>
    </footer>
  )
}
