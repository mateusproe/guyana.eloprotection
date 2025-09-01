'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import { ThemeToggle } from './ThemeToggle'
import { CTA } from './CTA'
import { Logo } from './Logo'
import { Menu, X } from 'lucide-react'

interface HeaderProps {
  onCTAClick: () => void
}

export function Header({ onCTAClick }: HeaderProps) {
  const { scrollDirection, scrollY } = useScrollDirection()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Show header when scrolling up OR when past section 2 (about 800px)
  const shouldShow = scrollDirection === 'up' || scrollY > 800

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Withstands', href: '#withstands' },
    { label: 'Gallery', href: '#gallery' },
  ]

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const headerHeight = 80 // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - headerHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsMobileMenuOpen(false) // Close mobile menu after navigation
  }

  return (
    <>
      <AnimatePresence>
        {shouldShow && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-800/20"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <div className="flex items-center justify-between h-20">
                {/* Logo */}
                <motion.button
                  onClick={() => handleNavClick('#home')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center text-gray-900 dark:text-white hover:text-primary dark:hover:text-white transition-colors"
                >
                  <Logo size="sm" />
                  <div className="ml-3 hidden sm:block">
                    <div className="text-lg font-bold">Elo Protection</div>
                    <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold">Guyana</div>
                  </div>
                </motion.button>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-8">
                  {navItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors font-medium"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>

                {/* Right Side */}
                <div className="flex items-center space-x-4">
                  <ThemeToggle />
                  
                  <CTA
                    onClick={onCTAClick}
                    size="sm"
                    className="hidden sm:inline-flex bg-white text-black hover:bg-gray-100 dark:bg-white dark:text-black dark:hover:bg-gray-100"
                  >
                    Get Launch Offer
                  </CTA>

                  {/* Mobile Menu Button */}
                  <button 
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="lg:hidden p-2 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Menu Modal - Top Right Corner */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20, y: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20, y: -20 }}
              className="absolute top-6 right-6 bg-white dark:bg-gray-800 rounded-2xl p-6 w-72 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Menu
                </h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* CTA Button */}
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <CTA
                  onClick={() => {
                    onCTAClick()
                    setIsMobileMenuOpen(false)
                  }}
                  size="sm"
                  className="w-full justify-center bg-white text-black hover:bg-gray-100 dark:bg-white dark:text-black dark:hover:bg-gray-100"
                >
                  Schedule Free Test
                </CTA>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

