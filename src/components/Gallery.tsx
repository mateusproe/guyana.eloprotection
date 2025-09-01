'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Section } from './Section'
import { Placeholder } from './Placeholder'

interface GalleryItem {
  id: number
  type: 'image' | 'video'
  src: string
  width: number
  height: number
  title: string
}

export function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const galleryItems: GalleryItem[] = [
    { id: 1, type: 'image', src: '/images/before-after-protection.png', width: 1600, height: 900, title: 'Before and After Floor Protection' },
    { id: 2, type: 'image', src: '/images/construction-site-protection.jpeg', width: 1920, height: 1080, title: 'Construction Site Protection' },
    { id: 3, type: 'image', src: '/images/stairway-protection.png', width: 1200, height: 1600, title: 'Stairway Protection System' },
    { id: 4, type: 'image', src: '/images/heavy-machinery-protection.jpeg', width: 1920, height: 1080, title: 'Heavy Machinery Protection' },
    { id: 5, type: 'image', src: '/images/rain-protection-test.jpeg', width: 1080, height: 1080, title: 'Rain Protection Test' },
    { id: 6, type: 'image', src: '/images/pool-area-protection.png', width: 1600, height: 900, title: 'Pool Area Protection' },
    { id: 7, type: 'image', src: '/images/commercial-floor-protection.jpg', width: 1920, height: 1080, title: 'Commercial Floor Protection' },
    { id: 8, type: 'image', src: '/images/installation-process.JPG', width: 1200, height: 900, title: 'Installation Process' },
    { id: 9, type: 'image', src: '/images/modular-system-detail.jpg', width: 1080, height: 1080, title: 'Modular System Detail' },
    { id: 10, type: 'video', src: '/videos/marble-surface-protection.mp4', width: 1920, height: 1080, title: 'Marble Surface Protection Demo' },
  ]

  const openLightbox = (item: GalleryItem, index: number) => {
    setSelectedItem(item)
    setCurrentIndex(index)
  }

  const closeLightbox = () => {
    setSelectedItem(null)
  }

  const navigateGallery = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? (currentIndex - 1 + galleryItems.length) % galleryItems.length
      : (currentIndex + 1) % galleryItems.length
    
    setCurrentIndex(newIndex)
    setSelectedItem(galleryItems[newIndex])
  }

  return (
    <Section id="gallery" background="transparent">
      <div className="space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Project Gallery
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            See our protection system in action across different construction projects and environments
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`
                cursor-pointer
                ${index === 0 ? 'md:col-span-2' : ''}
                ${index === 3 ? 'lg:row-span-2' : ''}
              `}
              onClick={() => openLightbox(item, index)}
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-full object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-6xl max-h-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                navigateGallery('prev')
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                navigateGallery('next')
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === 'image' ? (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full max-w-4xl max-h-[80vh] object-contain"
                />
              ) : (
                <video
                  src={selectedItem.src}
                  className="w-full max-w-4xl max-h-[80vh] object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              )}
              
              {/* Title */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedItem.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  {currentIndex + 1} de {galleryItems.length}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </Section>
  )
}
