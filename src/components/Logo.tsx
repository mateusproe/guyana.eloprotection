'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-24'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${sizeClasses[size]} ${className} relative`}
    >
      <Image
        src="/images/logo.png"
        alt="Elo Protection Logo"
        width={200}
        height={100}
        className={`${sizeClasses[size]} w-auto object-contain`}
        priority
      />
    </motion.div>
  )
}

