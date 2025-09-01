'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CTA } from './CTA'
import { Logo } from './Logo'
import { useTheme } from '@/hooks/useTheme'

interface HeroProps {
  onCTAClick: () => void
}

export function Hero({ onCTAClick }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { theme } = useTheme()
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  // Advanced scroll effects
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -100])
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 15])
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 1000])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (typeof window !== 'undefined') {
        setMousePosition({
          x: (e.clientX - window.innerWidth / 2) / 50,
          y: (e.clientY - window.innerHeight / 2) / 50
        })
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // Autoplay handled via HTML attributes; avoid calling play()/load()
  // to prevent AbortError when source changes on theme toggle.

  return (
    <motion.section
      ref={ref}
      id="inicio"
      className="relative min-h-[95vh] md:min-h-[120vh] flex items-center justify-center overflow-hidden"
      style={{
        opacity,
        scale,
        y,
        rotateX,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Video Background - Adaptive by Theme */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          key={theme} // Force re-render when theme changes
          className="hero-video absolute inset-0 w-full h-full object-cover transform scale-[0.92] md:scale-100"
          style={{
            filter: `blur(${Math.min(scrollY.get() * 0.01, 3)}px)`,
          }}
        >
          <source 
            src={theme === 'dark' ? "/videos/hero-background-dark.mp4" : "/videos/hero-background-light.mp4"} 
            type="video/mp4" 
          />
        </video>
        
        {/* Dark overlay for better logo visibility - only in light mode */}
        {theme === 'light' && <div className="absolute inset-0 bg-black/20" />}
        
        {/* Gradient overlays for depth */}
        <motion.div
          style={{
            opacity: Math.min(scrollY.get() * 0.002, 0.3),
          }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30"
        />
      </div>

      {/* Main Content - Text at Top */}
      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen pt-10 md:pt-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            transform: `translate3d(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px, 0)`,
            filter: `blur(${Math.min(scrollY.get() * 0.02, 5)}px)`,
          }}
          className="flex flex-col items-center text-center w-full min-h-screen"
        >
          {/* Title - positioned lower on mobile for visibility */}
          <motion.h1
            className={`mt-16 md:mt-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-8 font-bold tracking-wide text-center max-w-5xl leading-tight ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{
              filter: `blur(${Math.min(scrollY.get() * 0.015, 3)}px)`,
              textShadow: theme === 'dark' ? '0 4px 10px rgba(0,0,0,0.8)' : '0 4px 10px rgba(255,255,255,0.8)'
            }}
          >
            {/* Text Reveal Animation - single line */}
            <span className="block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              >
                Trusted Worldwide. Now in Guyana.
              </motion.span>
            </span>
          </motion.h1>

          {/* Logo - Centered below title */}
          <motion.div
            className="flex justify-center items-center mt-[28vh] md:mt-[30vh] mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <Logo size="lg" className="static-logo" />
          </motion.div>

          {/* CTA Button - Smaller size */}
          <motion.div
            className="mt-auto mb-60 md:mb-[17rem]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            style={{
              filter: `blur(${Math.min(scrollY.get() * 0.01, 2)}px)`,
            }}
          >
            <CTA
              onClick={onCTAClick}
              size="sm"
              className="text-sm px-6 py-2 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-500 bg-white text-black hover:bg-gray-100 dark:bg-white dark:text-primary dark:hover:bg-gray-100"
            >
              Get Launch Offer in Guyana
            </CTA>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator - Positioned at Bottom */}
        <motion.div
          className="absolute bottom-6 inset-x-0 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            filter: `blur(${Math.min(scrollY.get() * 0.01, 2)}px)`,
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`flex flex-col items-center ${
              theme === 'dark' ? 'text-white/80' : 'text-gray-700/80'
            }`}
          >
            <span className="text-sm mb-3 font-light tracking-wider">Scroll to discover</span>
            <div className={`w-6 h-10 border-2 rounded-full flex justify-center ${
              theme === 'dark' ? 'border-white/40' : 'border-gray-700/40'
            }`}>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-1 h-3 rounded-full mt-2 ${
                  theme === 'dark' ? 'bg-white/60' : 'bg-gray-700/60'
                }`}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements for Depth */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </motion.section>
  )
}
