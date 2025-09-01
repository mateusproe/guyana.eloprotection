'use client'

import { motion } from 'framer-motion'
import { CheckCircle, DollarSign, RotateCcw, Users, GraduationCap } from 'lucide-react'
import { Section } from './Section'
import { CTA } from './CTA'

interface FranchiseProps {
  onFranchiseClick: () => void
}

export function Franchise({ onFranchiseClick }: FranchiseProps) {
  const benefits = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Rental Model per m²',
      description: 'Recurring revenue system based on protected area coverage'
    },
    {
      icon: <RotateCcw className="w-6 h-6" />,
      title: 'ROI in 3 Projects',
      description: 'Recover your investment quickly with high profit margins'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Complete Support',
      description: 'Training, marketing, and continuous technical support'
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Specialized Training',
      description: 'Complete certification for you and your team'
    }
  ]

  return (
    <Section id="franchise" background="light">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6"
        >
          Become a Franchisee
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
        >
          Join the most innovative floor protection network in the market. 
          Unique business opportunity with guaranteed returns.
        </motion.p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary dark:text-blue-400">
              {benefit.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {benefit.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {benefit.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
      >
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-primary dark:text-blue-400 mb-2">
            70+
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            Active Franchisees Worldwide
          </div>
        </div>
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-primary dark:text-blue-400 mb-2">
            5
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            Operating Countries
          </div>
        </div>
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-primary dark:text-blue-400 mb-2">
            20+
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            Years of Experience
          </div>
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <CTA
          onClick={onFranchiseClick}
          size="lg"
          className="text-xl px-12 py-6 shadow-2xl"
        >
          <Users className="w-6 h-6 mr-3" />
          Become a Franchisee
        </CTA>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
          Fill out a quick form and our team will contact you
        </p>
      </motion.div>
    </Section>
  )
}
