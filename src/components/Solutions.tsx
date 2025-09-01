'use client'

import { motion } from 'framer-motion'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'
import { Building, Home, ArrowUpDown, Waves, ChefHat } from 'lucide-react'

const solutions = [
  {
    icon: Building,
    title: 'Outdoor Applications',
    description: 'Weather-resistant protection for exterior construction environments, engineered to withstand heavy traffic and extreme conditions.',
    features: ['Weather-resistant coating', 'UV-stabilized materials', 'Heavy-duty traffic rated']
  },
  {
    icon: Home,
    title: 'Indoor Installations',
    description: 'Premium protection solution for interior environments, preserving delicate finishes during construction phases.',
    features: ['Zero-residue removal', 'Surface-safe adhesion', 'Dust-barrier technology']
  },
  {
    icon: ArrowUpDown,
    title: 'Stairway Systems',
    description: 'Specialized protection for vertical circulation elements, ensuring safety compliance during construction.',
    features: ['Anti-slip surface', 'Conformable design', 'Safety-rated materials']
  },
  {
    icon: Waves,
    title: 'Pool & Wet Areas',
    description: 'Waterproof protection specifically engineered for aquatic environments and moisture-prone installations.',
    features: ['100% waterproof', 'Chemical-resistant', 'Non-slip certified']
  },
  {
    icon: ChefHat,
    title: 'Countertop Protection',
    description: 'Ultra-thin protection for premium surface installations, maintaining precision tolerances.',
    features: ['Ultra-thin profile', 'Precision-cut edges', 'Premium surface safe']
  }
]

export function Solutions() {
  const { ref, isInView } = useInViewAnimation()

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-600/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Technical Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Specialized protection systems engineered for every construction environment and surface type
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 relative overflow-hidden">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {solution.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {solution.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Need a custom solution for your specific project requirements?
          </p>
          <button className="bg-primary hover:bg-primary/90 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-black px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Consult Our Technical Specialists
          </button>
        </motion.div>
      </div>
    </section>
  )
}

