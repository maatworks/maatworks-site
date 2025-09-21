'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ChevronRight } from 'lucide-react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLightBackground, setIsLightBackground] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 50)
      
      // For non-home pages, always use light background styling
      if (router.pathname !== '/') {
        setIsLightBackground(true)
        return
      }
      
      // Check if we're over light background sections on home page
      const heroHeight = window.innerHeight
      const servicesSection = document.getElementById('services')
      const successCasesSection = document.getElementById('success-cases')
      const insightsSection = document.getElementById('insights')
      
      let overLightBackground = false
      
      if (servicesSection && scrollY > servicesSection.offsetTop - 100) {
        overLightBackground = true
      }
      if (successCasesSection && scrollY > successCasesSection.offsetTop - 100) {
        overLightBackground = true
      }
      if (insightsSection && scrollY > insightsSection.offsetTop - 100) {
        overLightBackground = true
      }
      
      // Check if we're in the hero section (dark background)
      if (scrollY < heroHeight) {
        overLightBackground = false
      }
      
      setIsLightBackground(overLightBackground)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [router.pathname])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? isLightBackground
            ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-lg'
            : 'bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <Link href="/" className={`text-2xl lg:text-3xl font-heading font-bold transition-colors duration-300 ${
              isLightBackground 
                ? 'text-gray-900 hover:text-royalBlue' 
                : 'text-white hover:text-accentGlow'
            }`}>
              Maatworks
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <Link
                  href={item.href}
                  className={`relative font-medium transition-colors duration-300 group ${
                    isLightBackground 
                      ? 'text-gray-700 hover:text-gray-900' 
                      : 'text-white/90 hover:text-white'
                  } ${router.pathname === item.href ? 'text-royalBlue' : ''}`}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-royalBlue to-accentGlow group-hover:w-full transition-all duration-300 ${
                    isLightBackground ? 'opacity-80' : 'opacity-100'
                  } ${router.pathname === item.href ? 'w-full' : ''}`}></span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hidden lg:block"
          >
            <Link href="/contact">
              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: isLightBackground 
                    ? "0 0 30px rgba(65, 105, 225, 0.4)"
                    : "0 0 30px rgba(65, 105, 225, 0.6)",
                  backgroundColor: isLightBackground 
                    ? "rgba(65, 105, 225, 0.95)"
                    : "rgba(65, 105, 225, 0.9)"
                }}
                whileTap={{ scale: 0.95 }}
                className={`group relative overflow-hidden rounded-full px-6 py-3 font-semibold text-sm transition-all duration-300 ${
                  isLightBackground
                    ? 'bg-gradient-to-r from-royalBlue to-accentGlow text-white shadow-lg hover:shadow-xl'
                    : 'bg-gradient-to-r from-royalBlue to-accentGlow text-white shadow-glow'
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accentGlow to-royalBlue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
              isLightBackground 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
