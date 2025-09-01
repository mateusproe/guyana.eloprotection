'use client'

import { motion } from 'framer-motion'
import { 
  Search, 
  Wrench, 
  Eye, 
  CheckCircle, 
  Shield, 
  Truck, 
  DollarSign, 
  Award 
} from 'lucide-react'
import { Section } from './Section'
import { StepCard } from './StepCard'
import { FeatureCard } from './FeatureCard'
import { Placeholder } from './Placeholder'

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Site Assessment',
      description: 'Comprehensive measurement and planning to ensure optimal protection coverage for your specific project requirements.',
      icon: <Search className="w-8 h-8" />
    },
    {
      number: 2,
      title: 'Modular Installation',
      description: 'Tool-free modular assembly system. Quick deployment by any construction team member without specialized training.',
      icon: <Wrench className="w-8 h-8" />
    },
    {
      number: 3,
      title: 'Project Monitoring',
      description: 'Continuous maintenance and inspection throughout construction phases to ensure maximum protection integrity.',
      icon: <Eye className="w-8 h-8" />
    },
    {
      number: 4,
      title: 'Clean Removal',
      description: 'Complete system removal with zero-residue guarantee, delivering pristine floor conditions upon project completion.',
      icon: <CheckCircle className="w-8 h-8" />
    }
  ]

  const features = [
    {
      title: 'Superior Engineering',
      description: 'Exclusive performance guarantee for exterior, interior, and hardwood applications. Maximum resistance to impact, abrasion, and weather conditions.',
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: 'Complete Service',
      description: 'Transportation, labor, installation, maintenance, and removal included. Your floor protection is our complete responsibility.',
      icon: <Truck className="w-6 h-6" />
    },
    {
      title: 'Cost-Effective Rental',
      description: 'Economic efficiency, sustainability, and ROI in just 3 projects. Intelligent business model for premium contractors.',
      icon: <DollarSign className="w-6 h-6" />
    },
    {
      title: 'Unlimited Warranty',
      description: 'Accelerates project timeline while providing total security for your construction. Zero-worry guarantee.',
      icon: <Award className="w-6 h-6" />
    }
  ]

  return (
    <Section id="how-it-works" background="dark">
      <div className="space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our process is streamlined, efficient, and guarantees complete floor protection throughout your project
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              {...step}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Video Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative w-full rounded-2xl shadow-2xl overflow-hidden"
            style={{ paddingBottom: '56.25%' }}
          >
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/videos/installation-process.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </motion.div>

        {/* Differentials */}
        <div id="why-choose-us" className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Us
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              What sets us apart in floor protection
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Technical Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700"
        >
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Technical Specifications
          </h4>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Material</h5>
              <p className="text-gray-600 dark:text-gray-300">Eco-friendly recycled rubber polymers</p>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Surface</h5>
              <p className="text-gray-600 dark:text-gray-300">Diamond pattern (maximum grip)</p>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Backing</h5>
              <p className="text-gray-600 dark:text-gray-300">Impact absorption technology</p>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">System</h5>
              <p className="text-gray-600 dark:text-gray-300">Modular diamond interlocking</p>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Thickness</h5>
              <p className="text-gray-600 dark:text-gray-300">60px variable profile</p>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Assembly</h5>
              <p className="text-gray-600 dark:text-gray-300">Tool-free installation</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
