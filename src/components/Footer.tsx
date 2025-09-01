'use client'

import { motion } from 'framer-motion'
import { Linkedin, Instagram, Facebook, MessageCircle } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Cookies', href: '#' },
  ]

  const socialLinks = [
    { 
      label: 'LinkedIn', 
      href: 'https://www.linkedin.com/company/elo-protection/',
      icon: Linkedin
    },
    { 
      label: 'Instagram', 
      href: 'https://www.instagram.com/eloprotection/',
      icon: Instagram
    },
    { 
      label: 'Facebook', 
      href: 'https://www.facebook.com/eloprotection',
      icon: Facebook
    },
    { 
      label: 'WhatsApp', 
      href: 'https://wa.me/5584981088164?text=' + encodeURIComponent("Hello! I came through the Elo Protection Guyana website."),
      icon: MessageCircle
    },
  ]

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 items-center"
        >
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">Elo Protection</h3>
            <p className="text-gray-400 text-sm">
              Original Modular Floor Protection System
            </p>
          </div>

          {/* Legal Links and Franchise Button */}
          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-6 mb-4">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
            
            {/* Franchise Button */}
            <motion.a
              href="https://eloprotection.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Become a Franchisee
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-8 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} Elo Protection. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

