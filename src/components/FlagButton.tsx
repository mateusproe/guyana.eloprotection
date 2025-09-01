'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FlagButtonProps {
  country: string
  flag: string
  status: 'active' | 'coming-soon'
  details?: string
  links?: Array<{ name: string; url: string }>
  delay?: number
}

const flagImages: Record<string, string> = {
  'Brazil': '/flags/brazil.png',
  'United States': '/flags/usa.png',
  'Paraguay': '/flags/paraguay.png',
  'Guyana': '/flags/guyana.png',
  'United Arab Emirates': '/flags/uae.png',
  'Portugal': '/flags/portugal.png',
  'Spain': '/flags/spain.png',
  'Germany': '/flags/germany.png',
  'France': '/flags/france.png',
  'Netherlands': '/flags/netherlands.png',
  'Italy': '/flags/italy.png',
  'Canada': '/flags/canada.png',
  'United Kingdom': '/flags/uk.png',
}

export function FlagButton({ country, flag, status, details, links, delay = 0 }: FlagButtonProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const flagImage = flagImages[country]

  const handleClick = () => {
    if (status === 'active' && (details || links)) {
      setIsExpanded(!isExpanded)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="w-full"
    >
      <motion.button
        onClick={handleClick}
        disabled={status === 'coming-soon'}
        whileHover={status === 'active' ? { scale: 1.02, y: -2 } : {}}
        whileTap={status === 'active' ? { scale: 0.98 } : {}}
        className={`
          w-full p-4 rounded-xl border-2 transition-all duration-300 text-left
          ${status === 'active' 
            ? 'border-primary bg-white dark:bg-gray-800 hover:shadow-lg cursor-pointer' 
            : 'border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 cursor-not-allowed opacity-60'
          }
        `}
        title={status === 'coming-soon' ? 'Coming Soon' : undefined}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* Flag Image */}
            <div className="relative w-8 h-8 rounded-full overflow-hidden shadow-sm">
              {flagImage ? (
                <Image
                  src={flagImage}
                  alt={`${country} flag`}
                  width={32}
                  height={32}
                  className="w-full h-full object-cover flag-image"
                  style={{ 
                    filter: 'none !important',
                    opacity: '1 !important'
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs">
                  {flag}
                </div>
              )}
            </div>
            
            <span className="font-semibold text-gray-900 dark:text-white">
              {country}
            </span>
            
            {status === 'coming-soon' && (
              <span className="text-xs bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
                Coming Soon
              </span>
            )}

            {/* Active Indicator */}
            {status === 'active' && (
              <motion.div
                className="w-2 h-2 bg-green-500 rounded-full shadow-sm"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </div>
          
          {status === 'active' && (details || links) && (
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-500" />
            </motion.div>
          )}
        </div>
      </motion.button>

      {/* Expanded Content */}
      {status === 'active' && isExpanded && (details || links) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-2 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
        >
          {details && (
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              {details}
            </p>
          )}
          
          {links && links.length > 0 && (
            <div className="space-y-2">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-primary hover:text-blue-600 transition-colors font-medium"
                >
                  {link.name} →
                </a>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

