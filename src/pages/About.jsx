import { useLayoutEffect, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import meImage from '../assets/me.jpg'
import kishoreImage from '../assets/kishore.jpg'


gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const containerRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    window.scrollTo(0, 0)

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      lenis.destroy()
    }
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const revealElements = gsap.utils.toArray('.reveal-text');
      revealElements.forEach((el) => {
        gsap.fromTo(el, 
          { y: 50, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      
      <section className="relative w-full pt-48 pb-24 md:py-64 px-6 md:px-16 lg:px-24 flex flex-col justify-center items-start overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-zinc-500 mb-8"
          >
            Our Story
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-['Bricolage_Grotesque'] text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-tight mb-12"
          >
            We are the <br />
            <span className="text-zinc-600">Peak.</span>
          </motion.h1>
          
          <div className="w-full h-[1px] bg-zinc-800 my-16" />
          
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 text-zinc-400 text-lg md:text-xl max-w-4xl">
            <p className="reveal-text flex-1">
              Based at the intersection of robust engineering and avant-garde aesthetic design, Peak Digital translates complex business objectives into intuitive, luxury digital products. We don't just build websites; we craft interactive journeys.
            </p>
            <p className="reveal-text flex-1">
              Our multidisciplinary team of designers, motion artists, and developers work synchronously to craft web applications that redefine industry standards. We blur the lines between spatial interfaces and corporate portals.
            </p>
          </div>
          
          <div className="mt-32">
            <h2 className="reveal-text font-['Bricolage_Grotesque'] text-4xl mb-12 text-white">Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <a 
                href="https://www.instagram.com/crrishav/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="reveal-text p-8 border border-zinc-800 rounded-xl bg-zinc-900/30 hover:bg-zinc-800 transition-colors group block relative overflow-hidden"
              >
                <div className="w-full h-64 md:h-72 bg-zinc-800 rounded-lg mb-6 overflow-hidden">
                  <img 
                    src={meImage} 
                    alt="Rishav Chaudhary" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-['Bricolage_Grotesque'] text-white mb-2">Rishav Chaudhary</h3>
                <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Founder, Creative Director & Senior Developer</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest">
                  <span>Instagram</span>
                  <span>→</span>
                </div>
              </a>

              <a
                href="https://www.instagram.com/kixhz_/"
                target="_blank"
                rel="noopener noreferrer"
                className="reveal-text p-8 border border-zinc-800 rounded-xl bg-zinc-900/30 hover:bg-zinc-800 transition-colors group block relative overflow-hidden"
              >
                <div className="w-full h-64 md:h-72 bg-zinc-800 rounded-lg mb-6 overflow-hidden">
                  <img
                    src={kishoreImage}
                    alt="Kishore"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-['Bricolage_Grotesque'] text-white mb-2">Kishore</h3>
                <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Co-founder & Project Manager</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest">
                  <span>Instagram</span>
                  <span>→</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
