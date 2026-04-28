import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo.jsx'

const contactEmail = 'peakdigital.agency23@gmail.com'
const contactPhone = '+91 8778284780'
const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent('Let\'s Talk - Peak Digital')}`
const whatsappHref = 'https://wa.me/918778284780'

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  // Track scroll for a glassy navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'About', path: '/about' },
    { name: 'Expertise', path: '/expertise' },
    { name: 'Process', path: '/process' }
  ]

  const menuVariants = {
    closed: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
    },
    open: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
    }
  }

  const linkVariants = {
    closed: { y: "150%", rotate: 5, opacity: 0 },
    open: (i) => ({
      y: 0,
      rotate: 0,
      opacity: 1,
      transition: { delay: 0.3 + (i * 0.1), duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    })
  }

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-16 pt-6 pb-6 pointer-events-auto transition-all duration-500 ease-in-out ${
          scrolled ? 'bg-black/70 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity z-50 mix-blend-difference">
          <Logo className="h-8 md:h-10 text-[#F0F0F0]" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 translate-x-4 md:translate-x-8 mix-blend-difference">
          <Link to="/work" className={`hover:text-white transition-colors duration-300 ${location.pathname === '/work' ? 'text-white' : ''}`}>Work</Link>
          <Link to="/about" className={`hover:text-white transition-colors duration-300 ${location.pathname === '/about' ? 'text-white' : ''}`}>About</Link>
          <Link to="/expertise" className={`hover:text-white transition-colors duration-300 ${location.pathname === '/expertise' ? 'text-white' : ''}`}>Expertise</Link>
          <Link to="/process" className={`hover:text-white transition-colors duration-300 ${location.pathname === '/process' ? 'text-white' : ''}`}>Process</Link>
        </div>

        <div className="flex items-center gap-4 z-50">
          <a href={mailtoHref} className="hidden sm:block border border-white/20 rounded-full px-6 py-2 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-all duration-300">
            Let's Talk
          </a>
          
          {/* Luxury Mobile Hamburger Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 overflow-hidden relative z-50 group hover:bg-white/20 transition-all duration-300"
          >
            <div className="flex flex-col items-center justify-center gap-[5px]">
              <motion.div 
                animate={isMenuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="w-5 h-[1.5px] bg-white origin-center"
              />
              <motion.div 
                animate={isMenuOpen ? { width: 0, opacity: 0 } : { width: "1.25rem", opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="h-[1.5px] bg-white"
              />
              <motion.div 
                animate={isMenuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="w-5 h-[1.5px] bg-white origin-center"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col justify-center px-8 sm:px-16"
          >
            {/* Background luxury accent */}
            <div className="absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-zinc-900/40 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-20%] w-[60vw] h-[60vw] bg-white/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex flex-col gap-6 relative z-10 mt-12">
              {navLinks.map((link, i) => (
                <div key={link.name} className="overflow-hidden py-1">
                  <motion.div
                    custom={i}
                    variants={linkVariants}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`font-['Bricolage_Grotesque'] text-5xl sm:text-6xl md:text-7xl font-bold tracking-wider relative group flex items-center gap-4 ${location.pathname === link.path ? 'text-white' : 'text-zinc-600 hover:text-white'} transition-colors duration-400`}
                    >
                      {location.pathname === link.path && (
                        <motion.span 
                          layoutId="active-indicator"
                          className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white block" 
                        />
                      )}
                      <span>{link.name}</span>
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-12 left-8 sm:left-16 right-8 sm:right-16 flex justify-between items-end border-t border-white/10 pt-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="flex flex-col gap-2 text-zinc-500 uppercase tracking-widest text-[10px] sm:text-xs font-bold"
              >
                <span className="text-white/40 mb-2">Contact</span>
                <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors">{contactEmail}</a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{contactPhone}</a>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="flex flex-col gap-2 text-zinc-500 uppercase tracking-widest text-[10px] sm:text-xs font-bold text-right"
              >
                <span className="text-white/40 mb-2">Social</span>
                <a href="https://www.instagram.com/peeakdigital/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
