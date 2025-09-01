'use client'

import { motion } from 'framer-motion'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'
import { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  fullHeight?: boolean
  background?: 'light' | 'dark' | 'transparent'
}

export function Section({ 
  id, 
  children, 
  className = '', 
  fullHeight = false,
  background = 'transparent' 
}: SectionProps) {
  const { ref, isInView } = useInViewAnimation({ threshold: 0.1 })

  const backgroundClasses = {
    light: 'bg-white dark:bg-gray-900',
    dark: 'bg-gray-50 dark:bg-gray-800',
    transparent: 'bg-transparent'
  }

  return (
    <section
      id={id}
      ref={ref}
      className={`
        relative w-full
        ${fullHeight ? 'min-h-screen' : 'py-16 md:py-24'}
        ${backgroundClasses[background]}
        ${className}
      `}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl"
      >
        {children}
      </motion.div>
    </section>
  )
}

