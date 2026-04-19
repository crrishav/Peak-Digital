import { Outlet, useLocation } from 'react-router-dom'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import NavBar from './navBar.jsx'
import Footer from './footer.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Layout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null)

  useLayoutEffect(() => {
    // 1. Initialize Lenis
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

    lenisRef.current = lenis

    // 2. Connect to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // 3. Connect to GSAP Ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    // 4. Cleanup
    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, []);

  // Handle Scroll to Top on Page change
  useLayoutEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    
    // Fallback for non-lenis scroll
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    
    // Refresh ScrollTrigger to catch new layout
    ScrollTrigger.refresh()
  }, [pathname])

  return (
    <div className="bg-black min-h-screen text-white font-['Space_Grotesk'] selection:bg-white selection:text-black flex flex-col">
      <NavBar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
