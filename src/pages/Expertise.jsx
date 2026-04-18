import { useLayoutEffect, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export default function Expertise() {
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
      // Entrance animation for header
      gsap.fromTo('.header-reveal',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out', delay: 0.2 }
      );

      // Stacking cards animation
      const cards = gsap.utils.toArray('.expertise-card');
      
      cards.forEach((card, index) => {
        // Animate entrance of the card itself
        gsap.fromTo(card, 
          { opacity: 0, y: 100 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
            }
          }
        );

        // Sticky parallax scale/fade effect for stacking
        if (index < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 15%', 
            endTrigger: cards[index + 1],
            end: 'top 15%', 
            animation: gsap.to(card, { 
              scale: 0.95, 
              opacity: 0.5,
              ease: "none" 
            }),
            scrub: true,
            invalidateOnRefresh: true,
          });
        }
      });
      
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const expertiseData = [
    { id: '01', title: 'Creative Direction', desc: 'Crafting comprehensive visual systems that stand the test of time. We develop identities that resonate globally.', category: 'Strategy' },
    { id: '02', title: 'Immersive Web', desc: 'WebGL & GSAP powered spatial experiences that wow your users and redefine the bounds of the browser.', category: 'Development' },
    { id: '03', title: 'eCommerce', desc: 'Conversion-optimized luxury storefronts tailored for elite brands demanding high performance.', category: 'Platform' },
    { id: '04', title: 'Brand Identity', desc: 'Distinctive typography, art direction, and brand voice definition.', category: 'Design' },
    { id: '05', title: 'App Development', desc: 'Native and progressive web frameworks that deliver seamless mobile experiences.', category: 'Engineering' },
    { id: '06', title: 'Motion Design', desc: 'Cinema-quality micro-interactions and scroll-based storytelling.', category: 'Animation' }
  ];

  return (
    <div ref={containerRef} className="bg-[#050505] min-h-screen text-white relative">
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      
      <section className="relative w-full pt-40 md:pt-56 pb-24 px-6 md:px-16 flex flex-col items-center">
        <div className="max-w-6xl mx-auto w-full text-center">
          <p className="header-reveal text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-zinc-500 mb-6">
            The Digital Frontier
          </p>
          <h1 className="header-reveal font-['Bricolage_Grotesque'] text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] font-bold tracking-tight mb-12">
            Beyond the <br />
            <span className="text-zinc-600 italic font-medium">ordinary.</span>
          </h1>
        </div>
      </section>

      <section className="w-full pb-48 px-4 md:px-8">
        <div className="max-w-5xl mx-auto relative">
          {expertiseData.map((item, idx) => (
            <div 
              key={item.id} 
              className="expertise-card sticky top-[15vh] mb-[5vh] w-full h-[70vh] md:h-[65vh] flex flex-col md:flex-row rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/5 bg-[#0a0a0a] shadow-2xl"
              style={{
                zIndex: idx + 1
              }}
            >
              {/* Massive background number */}
              <div className="absolute -right-10 -bottom-10 lg:-right-20 lg:-bottom-20 text-[20rem] lg:text-[30rem] font-['Bricolage_Grotesque'] font-bold text-white/[0.02] leading-none pointer-events-none select-none">
                {item.id}
              </div>

              {/* Left Column: Title and category */}
              <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 relative z-10 bg-gradient-to-br from-white/[0.03] to-transparent">
                <div>
                  <div className="inline-block px-4 py-1 rounded-full border border-white/10 text-xs tracking-widest uppercase text-zinc-400 mb-6 lg:mb-8 bg-black/50 backdrop-blur-md">
                    {item.category}
                  </div>
                  <h2 className="font-['Bricolage_Grotesque'] text-4xl md:text-5xl lg:text-7xl leading-tight font-medium text-white">
                    {item.title}
                  </h2>
                </div>
                <div className="hidden md:flex items-center gap-4 text-zinc-500 font-bold tracking-widest uppercase text-xs">
                  <span>Explore</span>
                  <div className="w-12 h-[1px] bg-white/20" />
                </div>
              </div>

              {/* Right Column: Description */}
              <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10 bg-black/20">
                <p className="text-lg md:text-2xl lg:text-3xl text-zinc-400 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
