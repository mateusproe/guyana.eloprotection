'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Calendar } from 'lucide-react'
import { CTA } from './CTA'
import { Section } from './Section'

interface FinalCTAProps {
  onScheduleClick: () => void
}

export function FinalCTA({ onScheduleClick }: FinalCTAProps) {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hello! I came through the Elo Protection Guyana website.")
    window.open(`https://wa.me/5584981088164?text=${message}`, '_blank')
  }

  return (
    <Section id="contact" background="transparent">
      <div className="relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-600/20" />
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
          }} />
        </div>

        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Get Your Launch Offer Quote
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Special pricing for early adopters in Guyana. Calculate your project cost and secure your protection system today.
            </p>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CTA
                  onClick={handleWhatsAppClick}
                  size="lg"
                  className="text-xl px-12 py-6 bg-green-600 hover:bg-green-700 shadow-2xl"
                >
                  <MessageCircle className="w-6 h-6 mr-3" />
                  WhatsApp
                </CTA>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CTA
                  onClick={onScheduleClick}
                  size="lg"
                  className="text-xl px-12 py-6 shadow-2xl bg-white text-black hover:bg-gray-100 dark:bg-white dark:text-black dark:hover:bg-gray-100"
                >
                  <Calendar className="w-6 h-6 mr-3" />
                  Get Launch Offer
                </CTA>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary dark:text-blue-400 mb-2">20+</div>
              <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary dark:text-blue-400 mb-2">70+</div>
              <div className="text-gray-600 dark:text-gray-300">Active Franchisees</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary dark:text-blue-400 mb-2">5</div>
              <div className="text-gray-600 dark:text-gray-300">Countries</div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
