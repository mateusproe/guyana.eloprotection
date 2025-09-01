'use client'

import { motion } from 'framer-motion'
import { Section } from './Section'
import { FlagButton } from './FlagButton'

export function Units() {
  const activeUnits = [
    {
      country: 'Brazil',
      flag: '🇧🇷',
      status: 'active' as const,
      details: '73 active franchisees and expanding',
    },
    {
      country: 'United States',
      flag: '🇺🇸',
      status: 'active' as const,
      links: [
        { name: 'Miami', url: 'https://miami.eloprotection.com' },
        { name: 'Orlando', url: 'https://orlando.eloprotection.com' },
      ],
    },
    {
      country: 'Paraguay',
      flag: '🇵🇾',
      status: 'active' as const,
      links: [
        { name: 'Paraguay', url: 'https://paraguai.eloprotection.com' },
      ],
    },
    {
      country: 'Guyana',
      flag: '🇬🇾',
      status: 'active' as const,
      links: [
        { name: 'Guyana', url: 'https://guyana.eloprotection.com' },
      ],
    },
    {
      country: 'United Arab Emirates',
      flag: '🇦🇪',
      status: 'active' as const,
      links: [
        { name: 'Dubai', url: 'https://dubai.eloprotection.com' },
      ],
    },
  ]

  const comingSoonUnits = [
    { country: 'Portugal', flag: '🇵🇹', status: 'coming-soon' as const },
    { country: 'Spain', flag: '🇪🇸', status: 'coming-soon' as const },
    { country: 'Germany', flag: '🇩🇪', status: 'coming-soon' as const },
    { country: 'France', flag: '🇫🇷', status: 'coming-soon' as const },
    { country: 'Netherlands', flag: '🇳🇱', status: 'coming-soon' as const },
    { country: 'Italy', flag: '🇮🇹', status: 'coming-soon' as const },
    { country: 'Canada', flag: '🇨🇦', status: 'coming-soon' as const },
    { country: 'United Kingdom', flag: '🇬🇧', status: 'coming-soon' as const },
  ]

  return (
    <Section id="locations" background="light">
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
            Our Locations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Growing international presence, delivering quality protection to construction projects worldwide
          </p>
        </motion.div>

        {/* Active Units */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Active Locations
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeUnits.map((unit, index) => (
                <FlagButton
                  key={unit.country}
                  {...unit}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </motion.div>

          {/* Coming Soon Units */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Coming Soon
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {comingSoonUnits.map((unit, index) => (
                <FlagButton
                  key={unit.country}
                  {...unit}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Global Expansion Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-primary/10 dark:bg-primary/20 rounded-2xl p-8 text-center border border-primary/20"
        >
          <h4 className="text-2xl font-bold text-primary mb-4">
            Expansão Global em Andamento
          </h4>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Estamos constantemente expandindo nossa presença internacional para levar 
            o melhor em proteção de pisos para obras em todo o mundo. 
            <strong> Seja parte desta expansão!</strong>
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
