'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Placeholder } from './Placeholder'

const resistanceTypes = [
  {
    name: 'Rain',
    description: 'Proven waterproof protection for Guyana\'s tropical climate and heavy rainfall seasons',
    color: 'from-blue-600 to-blue-800',
    videoSrc: '/videos/rain-resistance-demo.mp4',
    imageText: ' '
  },
  {
    name: 'Heavy Machinery',
    description: 'Engineered for Guyana\'s mining and construction industry heavy equipment',
    color: 'from-yellow-600 to-yellow-800',
    videoSrc: '/videos/heavy-machinery-demo.mp4',
    imageText: ' '
  },
  {
    name: 'Fire',
    description: 'Fire-resistant protection for industrial facilities across Guyana',
    color: 'from-red-600 to-red-800',
    videoSrc: '/videos/fire-resistance-demo.mp4',
    imageText: '  '
  },
  {
    name: 'Heavy Work',
    description: 'Built for intensive construction projects throughout Guyana',
    color: 'from-gray-600 to-gray-800',
    videoSrc: '/videos/heavy-work-demo.mp4',
    imageText: '  '
  }
]

export function VideoMaterials() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentResistance, setCurrentResistance] = useState(0)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Calculate which resistance type should be active based on scroll
  const resistanceProgress = useTransform(scrollYProgress, [0, 1], [0, resistanceTypes.length - 1])
  
  useEffect(() => {
    const unsubscribe = resistanceProgress.onChange((latest) => {
      const newIndex = Math.round(latest)
      if (newIndex !== currentResistance && newIndex >= 0 && newIndex < resistanceTypes.length) {
        setCurrentResistance(newIndex)
      }
    })
    
    return unsubscribe
  }, [resistanceProgress, currentResistance])

  // Video scale and opacity
  const videoScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1.2, 1, 1, 0.8])
  const videoOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.3, 0.6, 0.6, 0.3])

  return (
    <div 
      id="withstands"
      ref={containerRef} 
      className="relative h-[400vh] bg-black"
    >
      {/* Fixed Video Background */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Videos/Images - Change based on current resistance type */}
        <div className="absolute inset-0">
          {resistanceTypes.map((resistance, index) => (
            <motion.div
              key={resistance.name}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentResistance === index ? 1 : 0,
                scale: currentResistance === index ? 1 : 1.1
              }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              <Placeholder
                width={1920}
                height={1080}
                text={resistance.imageText}
                className="w-full h-full object-cover"
              />
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-black/60" />
            </motion.div>
          ))}
        </div>

        {/* Video Overlay (Optional - can be removed if only images are needed) */}
        <motion.div
          className="relative w-full h-full"
          style={{
            scale: videoScale,
            opacity: videoOpacity
          }}
        >
          <video
            key={currentResistance}
            className="w-full h-full object-cover rounded-lg shadow-2xl"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={resistanceTypes[currentResistance].videoSrc} type="video/mp4" />
          </video>
        </motion.div>

        {/* Always Centered Text Content */}
        <div className="absolute inset-0 flex items-start justify-center z-20 pt-20">
          <div className="text-center max-w-4xl px-8">
            {/* Main Title - Always Visible - Moved Up */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Withstands
              </h2>
              <div className="w-24 h-1 bg-white mx-auto rounded-full" />
            </motion.div>

            {/* Current Resistance Info - Centered */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full">
              <motion.div
                key={currentResistance}
                className="space-y-6"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
              {/* Resistance Name */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {resistanceTypes[currentResistance].name}
              </h3>

              {/* Resistance Description */}
              <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                {resistanceTypes[currentResistance].description}
              </p>

              {/* Progress Indicator */}
              <div className="flex justify-center space-x-3 mt-8">
                {resistanceTypes.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      index === currentResistance 
                        ? 'bg-white scale-125' 
                        : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 inset-x-0 flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-white/60 text-center">
              <div className="text-sm mb-2">Continue scrolling</div>
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white/60 rounded-full mt-2" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Resistance Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <motion.div
            className="h-full bg-white"
            style={{
              scaleX: useTransform(scrollYProgress, [0, 1], [0, 1]),
              transformOrigin: 'left'
            }}
          />
        </div>
      </div>
    </div>
  )
}
