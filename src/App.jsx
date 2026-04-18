import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import mainImage from './assets/pictures/main.png'
import cutoutImage from './assets/pictures/coutout.png'

gsap.registerPlugin(ScrollTrigger)

const MotionH1 = motion.h1

function App() {
  const heroRootRef = useRef(null)
  const cutoutRef = useRef(null)
  const titleRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in and scale animation for cutout
      gsap.fromTo(
        cutoutRef.current,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
      )

      // Pin the text while scrolling
      ScrollTrigger.create({
        trigger: heroRootRef.current,
        pin: titleRef.current,
        start: 'top top',
        end: 'bottom top',
        markers: false,
      })
    }, heroRootRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section ref={heroRootRef} className="relative h-screen w-full overflow-hidden bg-black">
        <img
          src={mainImage}
          alt="Peak Digital base visual"
          className="absolute inset-0 h-full w-full object-cover object-[center_62%] sm:object-[center_60%] md:object-[center_58%]"
        />

        <div
          ref={titleRef}
          className="fixed left-0 right-0 top-1/3 z-20 flex items-center justify-center px-4"
        >
          <MotionH1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="text-center font-['Bricolage_Grotesque'] text-4xl font-extrabold uppercase leading-[0.9] tracking-[0.12em] text-zinc-100 sm:text-5xl md:text-7xl md:tracking-[0.18em] lg:text-8xl"
          >
            Peak Digital
          </MotionH1>
        </div>

        <img
          ref={cutoutRef}
          src={cutoutImage}
          alt="Peak Digital cutout overlay"
          className="absolute inset-0 z-20 h-full w-full object-cover object-[center_62%] sm:object-[center_60%] md:object-[center_58%]"
        />
      </section>

      <section className="relative h-screen w-full bg-[#1D67A1] z-0" />
    </>
  )
}

export default App
