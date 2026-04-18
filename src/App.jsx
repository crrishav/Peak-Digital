import { useLayoutEffect, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import NavBar from './components/navBar.jsx'
import mainImage from './assets/pictures/main.png'
import cutoutImage from './assets/pictures/coutout.png'

gsap.registerPlugin(ScrollTrigger)

const MotionH1 = motion.h1

function App() {
  const containerRef = useRef(null)
  const heroRootRef = useRef(null)
  const cutoutRef = useRef(null)
  const baseImgRef = useRef(null)
  const titleRef = useRef(null)
  const horizontalRootRef = useRef(null)
  const horizontalContentRef = useRef(null)
  const marqueeRef = useRef(null)

  // Lenis Setup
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

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      lenis.destroy()
    }
  }, [])

  // GSAP Animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in and scale animation for cutout
      gsap.fromTo(
        cutoutRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' },
      )
      gsap.fromTo(
        baseImgRef.current,
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 2, ease: 'power2.out' },
      )

      // Hero Parallax Scroll
      ScrollTrigger.create({
        trigger: heroRootRef.current,
        start: 'top top',
        end: 'bottom top',
        animation: gsap.timeline()
          .to(titleRef.current, { y: '60vh', ease: 'none' }, 0)
          .to(baseImgRef.current, { y: '15vh', ease: 'none' }, 0)
          .to(cutoutRef.current, { y: '-10vh', ease: 'none' }, 0),
        scrub: true,
      })

      // Horizontal Scroll Section
      const horizontalAmount = horizontalContentRef.current.offsetWidth - window.innerWidth;
      gsap.to(horizontalContentRef.current, {
        x: -horizontalAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: horizontalRootRef.current,
          start: 'top top',
          end: () => `+=${horizontalAmount}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      })

      // Marquee Infinite Animation
      gsap.to(marqueeRef.current, {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: -1
      })

      // Reveal animations for text arrays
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

      // Process Line Animation
      gsap.fromTo('.process-line',
        { height: 0 },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.process-container',
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: true
          }
        }
      )

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="bg-black text-white font-['Space_Grotesk'] selection:bg-white selection:text-black">
      
      {/* NAVIGATION */}
      <NavBar />

      {/* 1. HERO PARALLAX SECTION */}
      <section ref={heroRootRef} className="relative h-screen w-full overflow-hidden bg-black z-10">
        {/* Base Layer (Sky + Mountain) Z-0 */}
        <img
          ref={baseImgRef}
          src={mainImage}
          alt="Peak Digital base visual"
          className="absolute inset-x-0 bottom-[-15vh] w-full h-[115vh] object-cover object-[center_62%] z-0"
        />

        {/* Text Layer Z-10 - Adjusted placement and scaling for mobile multiline, pushed right slightly for visual alignment */}
        <div
          ref={titleRef}
          className="absolute inset-0 z-10 flex items-start justify-center pt-[15vh] md:pt-[17vh] px-4 pointer-events-none md:pl-[3vw]"
        >
          <MotionH1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="text-center font-['Bricolage_Grotesque'] text-[22vw] sm:text-[18vw] md:text-[8vw] lg:text-[7.5vw] xl:text-[7vw] font-extrabold uppercase leading-[0.8] md:leading-none tracking-widest text-[#F0F0F0]"
            style={{ textShadow: '0px 4px 50px rgba(0,0,0,0.5)' }}
          >
            Peak <br className="block md:hidden" /> Digital
          </MotionH1>
        </div>

        {/* Cutout Mask Layer Z-20 - Ensure it fully masks */}
        <img
          ref={cutoutRef}
          src={cutoutImage}
          alt="Peak Digital cutout overlay"
          className="absolute inset-x-0 bottom-[-5vh] z-20 w-full h-[105vh] object-cover object-[center_62%] pointer-events-none"
        />

        {/* Gradient transitioning from black out of the photographic mountain into our dark theme */}
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-30 pointer-events-none" />
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="relative w-full bg-black z-30 py-24 md:py-40 px-6 md:px-16 lg:px-24 flex flex-col justify-center items-start overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <p className="reveal-text text-sm md:text-base font-bold uppercase tracking-[0.3em] text-zinc-500 mb-8">
            The Summit of Web Design
          </p>
          <h2 className="reveal-text font-['Bricolage_Grotesque'] text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight mb-12">
            We architect <br />
            <span className="text-zinc-600">digital experiences</span> <br />
            that leave a lasting <br />
            impression.
          </h2>
          <div className="w-full h-[1px] bg-zinc-800 my-16" />
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 text-zinc-400 text-lg md:text-xl max-w-4xl">
            <p className="reveal-text flex-1">
              Based at the intersection of robust engineering and avant-garde aesthetic design, Peak Digital translates complex business objectives into intuitive, luxury digital products.
            </p>
            <p className="reveal-text flex-1">
              Our multidisciplinary team of designers, motion artists, and developers work synchronously to craft web applications that redefine industry standards.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MARQUEE SECTION */}
      <section className="relative w-full bg-zinc-950 z-30 py-20 border-y border-zinc-900 overflow-hidden flex items-center">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />
        
        <div ref={marqueeRef} className="flex whitespace-nowrap text-white opacity-50">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center space-x-16 px-8 text-3xl font-bold uppercase tracking-widest font-['Bricolage_Grotesque'] drop-shadow-sm">
              <span>Next.js</span>
              <span className="text-zinc-700 mx-4">•</span>
              <span>GSAP</span>
              <span className="text-zinc-700 mx-4">•</span>
              <span>WebGL</span>
              <span className="text-zinc-700 mx-4">•</span>
              <span>Framer Motion</span>
              <span className="text-zinc-700 mx-4">•</span>
              <span>Three.js</span>
              <span className="text-zinc-700 mx-4">•</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HORIZONTAL SCROLL EXPERTISE */}
      <section ref={horizontalRootRef} className="relative h-screen w-full bg-[#0a0a0a] z-30 overflow-hidden flex items-center">
        <div ref={horizontalContentRef} className="flex h-full items-center px-[5vw] md:px-[10vw]">
          
          <div className="w-[85vw] md:w-[40vw] flex-shrink-0 pr-12">
            <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-zinc-500 mb-8">
              Our Expertise
            </p>
            <h2 className="font-['Bricolage_Grotesque'] text-4xl md:text-6xl lg:text-7xl leading-tight text-white">
              A bespoke <br />approach.
            </h2>
          </div>

          {[
            { id: '01', title: 'Creative Direction', desc: 'Crafting comprehensive visual systems that stand the test of time.' },
            { id: '02', title: 'Immersive Web', desc: 'WebGL & GSAP powered spatial experiences that wow your users.' },
            { id: '03', title: 'eCommerce', desc: 'Conversion-optimized luxury storefronts tailored for elite brands.' },
            { id: '04', title: 'Brand Identity', desc: 'Distinctive typography and art direction.' }
          ].map((item) => (
            <div key={item.id} className="group relative w-[85vw] md:w-[45vw] h-[50vh] md:h-[60vh] flex-shrink-0 bg-zinc-900/40 border border-zinc-800 ml-6 md:ml-8 p-8 md:p-10 flex flex-col justify-between overflow-hidden transition-colors hover:bg-zinc-800/60 duration-500 rounded-2xl">
              <div className="text-zinc-700/50 font-['Bricolage_Grotesque'] text-6xl md:text-8xl font-bold transition-colors group-hover:text-white/20 delay-100">{item.id}</div>
              <div>
                <h3 className="text-2xl md:text-4xl lg:text-5xl font-['Bricolage_Grotesque'] mb-3 md:mb-4 text-white">{item.title}</h3>
                <p className="text-zinc-400 text-base md:text-lg max-w-sm">{item.desc}</p>
              </div>
            </div>
          ))}
          <div className="w-[10vw] flex-shrink-0" />
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section className="relative w-full bg-black z-30 py-32 md:py-48 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-24 text-center md:text-left">
            <p className="reveal-text text-sm md:text-base font-bold uppercase tracking-[0.3em] text-zinc-500 mb-6">
              How we work
            </p>
            <h2 className="reveal-text font-['Bricolage_Grotesque'] text-4xl md:text-6xl lg:text-7xl leading-tight text-white">
              Elevating the <br className="hidden md:block"/> standard process.
            </h2>
          </div>

          <div className="process-container relative pl-8 md:pl-16">
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-zinc-900">
              <div className="process-line w-full bg-white" />
            </div>

            {[
              { title: 'Discovery & Strategy', desc: 'Deep dive into your brand ethos, market positioning, and target demographics to build an ironclad strategy.' },
              { title: 'UX & Art Direction', desc: 'Crafting wireframes into stunning, high-fidelity prototypes that define the visual language of the project.' },
              { title: 'Creative Engineering', desc: 'Translating designs into buttery-smooth, performant code using cutting-edge web technologies.' }
            ].map((step, idx) => (
              <div key={idx} className="reveal-text relative mb-24 last:mb-0">
                <div className="absolute -left-[39px] md:-left-[71px] top-1 w-4 h-4 rounded-full bg-black border-2 border-zinc-600 outline outline-4 outline-black" />
                <span className="text-zinc-600 font-bold font-['Bricolage_Grotesque'] text-2xl md:text-3xl mb-2 block tracking-widest">Phase 0{idx+1}</span>
                <h3 className="text-3xl md:text-5xl font-['Bricolage_Grotesque'] mb-6 text-white">{step.title}</h3>
                <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="relative w-full bg-black z-30 py-32 pb-12 px-6 md:px-16 lg:px-24 overflow-hidden border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col gap-24 md:gap-32">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <h2 className="reveal-text font-['Bricolage_Grotesque'] text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] text-white">
              Reach the <br /> <span className="italic text-zinc-500">Summit.</span>
            </h2>
            <div className="flex flex-col gap-4 text-zinc-400 text-lg md:text-xl font-medium md:text-right mt-4 md:mt-0 items-start md:items-end">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-[0.15em] text-sm hover:bg-zinc-200 transition-colors duration-300 md:mb-2">
                Start a Project
              </button>
              <a href="#" className="hover:text-white transition-colors duration-300">hello@peakdigital.com</a>
              <a href="#" className="hover:text-white transition-colors duration-300">+1 (800) 123-4567</a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 pt-8 border-t border-zinc-900 text-xs md:text-sm text-zinc-600 font-medium uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Peak Digital. All rights reserved.</p>
            <div className="flex flex-wrap gap-6 md:gap-8">
              <a href="#" className="hover:text-white transition-colors duration-300">Twitter</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Instagram</a>
              <a href="#" className="hover:text-white transition-colors duration-300">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Dribbble</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App


