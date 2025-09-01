'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'
import { Placeholder } from './Placeholder'

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref, isInView } = useInViewAnimation()
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <div id="about" ref={containerRef} className="relative min-h-screen bg-white dark:bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y }}
          className="absolute inset-0 opacity-10 dark:opacity-5"
        >
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div
            ref={ref}
            style={{ opacity }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Elo Protection Guyana
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Bringing proven floor protection technology to Guyana's growing construction and industrial sectors. As part of a global network of 70+ active franchises, Elo Protection Guyana delivers the same world-class modular protection system trusted by major projects worldwide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  Perfect for Guyana's Climate
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Our modular protection system is specifically designed to withstand Guyana's tropical climate, heavy rainfall, and demanding industrial conditions. Proven across 70+ international franchises.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  Local Expertise, Global Standards
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Elo Protection Guyana combines local market knowledge with international best practices, ensuring your projects meet the highest protection standards while supporting Guyana's construction boom.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  Global Standards
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Trusted by premium contractors across 5 countries, our system meets the most stringent 
                  international building standards while reducing project timelines and material waste.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  Technical Innovation
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Featuring our proprietary diamond-pattern surface technology and impact-absorption 
                  backing system, ensuring maximum protection for all premium flooring installations.
                </p>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400 mb-2">20+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400 mb-2">70+</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Active Franchisees</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary dark:text-blue-400 mb-2">5</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Countries</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Placeholder 
                width={600} 
                height={400} 
                text="Premium Construction Site"
                className="w-full h-auto"
              />
              
              {/* Overlay Video */}
              <video
                className="absolute inset-0 w-full h-full object-cover"
                src="/videos/elofinish.mp4"
                autoPlay
                muted
                loop
                playsInline
              />
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute top-6 right-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <div className="text-center"></div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: 'linear' 
              }}
              className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 dark:bg-blue-400/10 rounded-full blur-xl"
            />
            
            <motion.div
              animate={{ 
                rotate: [360, 0],
                scale: [1, 0.9, 1]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity, 
                ease: 'linear' 
              }}
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-500/10 dark:bg-primary/10 rounded-full blur-xl"
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
