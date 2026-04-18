import { useLayoutEffect, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'


gsap.registerPlugin(ScrollTrigger)

export default function Process() {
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
    gsap.ticker.add((time) => lenis.raf(time * 1000))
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

      gsap.fromTo('.process-line',
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.process-container',
            start: 'top 30%',
            end: 'bottom 50%',
            scrub: true
          }
        }
      )
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef}>
      
      <section className="relative w-full pt-48 pb-32 md:py-64 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-32 text-center md:text-left">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-zinc-500 mb-6"
            >
              How we work
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-['Bricolage_Grotesque'] text-5xl md:text-7xl lg:text-8xl leading-tight text-white"
            >
              Elevating the <br className="hidden md:block"/> standard process.
            </motion.h2>
          </div>

          <div className="process-container relative pl-8 md:pl-24">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-zinc-900">
              <div className="process-line w-full bg-white" />
            </div>

            {[
              { title: 'Discovery & Strategy', desc: 'Deep dive into your brand ethos, market positioning, and target demographics to build an ironclad strategy.' },
              { title: 'UX & Wireframing', desc: 'Mapping out user journeys and interface architectures that ensure maximum conversion and usability without friction.' },
              { title: 'Art Direction', desc: 'Crafting wireframes into stunning, high-fidelity prototypes that define the visual language of the project.' },
              { title: 'Creative Engineering', desc: 'Translating designs into buttery-smooth, performant code using cutting-edge web technologies like React, GSAP, and WebGL.' },
              { title: 'Launch & Scale', desc: 'Rigorous QA testing, progressive enhancement, and managed infrastructure deployment to scale with your traffic.' }
            ].map((step, idx) => (
              <div key={idx} className="reveal-text relative mb-32 last:mb-0">
                <div className="absolute -left-[39px] md:-left-[103px] top-1 w-6 h-6 rounded-full bg-black border-[3px] border-zinc-600 outline outline-4 outline-black" />
                <span className="text-zinc-600 font-bold font-['Bricolage_Grotesque'] text-2xl md:text-4xl mb-4 block tracking-widest">Phase 0{idx+1}</span>
                <h3 className="text-4xl md:text-6xl font-['Bricolage_Grotesque'] mb-6 text-white">{step.title}</h3>
                <p className="text-zinc-400 text-lg md:text-2xl max-w-3xl leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
