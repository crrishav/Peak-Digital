import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import faisanKakaImg from '../assets/screenshot.PNG'

gsap.registerPlugin(ScrollTrigger)

export default function Work() {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      gsap.fromTo('.header-reveal',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.2 }
      )

      // Project cards reveal
      const projectCards = gsap.utils.toArray('.project-card')
      projectCards.forEach((card) => {
        gsap.fromTo(card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        )

        // Parallax effect on image
        const img = card.querySelector('.project-img')
        gsap.to(img, {
          y: '20%',
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const projects = [
    {
      id: '01',
      title: 'Faisan Kaka',
      category: 'Fashion / eCommerce',
      description: 'A bespoke React storefront for a premium fashion brand. Built with Vite and Sanity CMS, featuring fluid transitions and international currency support.',
      image: faisanKakaImg,
      status: 'In Development',
      link: 'https://faisan-kaka.vercel.app/'
    }
  ]

  return (
    <div ref={containerRef} className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      {/* Background glow accent */}
      <div className="fixed top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-zinc-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      {/* HERO SECTION */}
      <section className="relative pt-40 md:pt-56 pb-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <p className="header-reveal text-xs md:text-sm font-bold uppercase tracking-[0.5em] text-zinc-500 mb-8 block">
            Portfolio
          </p>
          <h1 className="header-reveal font-['Bricolage_Grotesque'] text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] font-bold leading-[0.85] tracking-tighter mb-12">
            Selected <br />
            <span className="text-zinc-700 italic font-medium">Works.</span>
          </h1>
          <div className="header-reveal w-full h-[1px] bg-zinc-800 mt-20" />
        </div>
      </section>

      {/* PROJECTS LIST */}
      <section className="relative px-6 md:px-16 lg:px-24 pb-40">
        <div className="max-w-7xl mx-auto space-y-32 md:space-y-64">
          {projects.map((project, index) => (
            <div key={project.id} className="project-card group grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-20 items-center">
              
              {/* Image Column */}
              <div className="lg:col-span-7 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-2xl md:rounded-[2.5rem] bg-zinc-900 border border-white/5">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-img absolute top-[-10%] left-0 w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Status Badge */}
                {project.status && (
                  <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest text-white">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2 animate-pulse" />
                    {project.status}
                  </div>
                )}
              </div>

              {/* Content Column */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-zinc-500 font-['Bricolage_Grotesque'] text-xl md:text-2xl font-bold">
                    {project.id}
                  </span>
                  <div className="w-12 h-[1px] bg-zinc-800" />
                  <span className="text-zinc-400 text-xs md:text-sm font-bold uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>

                <h2 className="font-['Bricolage_Grotesque'] text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                  {project.title}
                </h2>

                <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
                  {project.description}
                </p>

                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm md:text-base font-bold uppercase tracking-widest border-b border-white/20 pb-1 group-hover/link:border-white transition-colors duration-300">
                    Explore Project
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover/link:bg-white group-hover/link:text-black transition-all duration-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-[-45deg] group-hover/link:rotate-0 transition-transform duration-300">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
