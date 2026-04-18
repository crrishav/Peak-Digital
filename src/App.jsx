import { useEffect } from 'react'
import Lenis from 'lenis'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    })

    let rafId = 0

    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const services = [
    {
      title: 'Brand Systems',
      desc: 'Identity architecture, naming, and messaging frameworks that scale.',
    },
    {
      title: 'Web Experience Design',
      desc: 'Conversion-focused websites built with bold visuals and clear user paths.',
    },
    {
      title: 'Growth Creative',
      desc: 'Campaign concepts, social kits, and launch assets for velocity.',
    },
  ]

  const process = [
    'Discover and align business goals',
    'Shape a visual and content direction',
    'Design and prototype core journeys',
    'Build, launch, and optimize continuously',
  ]

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-300 selection:text-zinc-900">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 top-[-5rem] h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <section className="mx-auto flex w-full max-w-6xl flex-col px-6 pb-20 pt-8 md:px-10 lg:px-14">
        <header className="flex items-center justify-between border-b border-zinc-800 pb-5">
          <p className="font-['Bricolage_Grotesque'] text-xl font-semibold tracking-tight">Peak Digital</p>
          <a
            href="#contact"
            className="rounded-full border border-zinc-700 px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] transition hover:border-amber-300 hover:text-amber-300"
          >
            Start a Project
          </a>
        </header>

        <div className="relative mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <p className="inline-flex rounded-full border border-zinc-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
              Web Design Agency
            </p>
            <h1 className="font-['Bricolage_Grotesque'] text-5xl leading-[0.95] tracking-tight text-zinc-50 md:text-6xl lg:text-7xl">
              Design that feels sharp.
              <span className="block text-amber-300">Websites that move business.</span>
            </h1>
            <p className="max-w-2xl font-['Space_Grotesk'] text-lg text-zinc-300 md:text-xl">
              We partner with ambitious brands to craft digital experiences that look premium, tell clear stories, and convert with confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-zinc-950 transition hover:bg-amber-200"
              >
                View Services
              </a>
              <a
                href="#process"
                className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-zinc-100 transition hover:border-zinc-300"
              >
                Our Process
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Recent Results</p>
            <ul className="mt-4 space-y-4 font-['Space_Grotesk']">
              <li className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <span className="text-zinc-300">Avg. conversion uplift</span>
                <span className="text-3xl font-bold text-amber-300">+37%</span>
              </li>
              <li className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <span className="text-zinc-300">Projects launched</span>
                <span className="text-3xl font-bold text-sky-300">92</span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-zinc-300">Avg. lead quality score</span>
                <span className="text-3xl font-bold text-emerald-300">8.8/10</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 lg:px-14">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((item) => (
            <article key={item.title} className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 transition hover:-translate-y-1 hover:border-zinc-600">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Service</p>
              <h2 className="font-['Bricolage_Grotesque'] text-2xl tracking-tight text-zinc-50">{item.title}</h2>
              <p className="mt-3 font-['Space_Grotesk'] text-zinc-300">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 lg:px-14">
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">How We Work</p>
          <h3 className="mt-3 font-['Bricolage_Grotesque'] text-4xl leading-tight tracking-tight text-zinc-50 md:text-5xl">
            A focused process from first brief to measurable growth.
          </h3>
          <ul>
            {process.map((step, index) => (
              <li key={step} className="mt-6 flex items-start gap-4 border-t border-zinc-800 pt-6 font-['Space_Grotesk'] text-zinc-200">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-600 text-sm font-bold text-amber-300">
                  0{index + 1}
                </span>
                <span className="text-lg">{step}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-6xl px-6 pb-24 md:px-10 lg:px-14">
        <div className="rounded-3xl border border-amber-300/30 bg-gradient-to-r from-amber-300/20 via-zinc-900 to-sky-300/20 p-8 md:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">Ready to Scale?</p>
          <h4 className="mt-3 max-w-3xl font-['Bricolage_Grotesque'] text-4xl leading-tight tracking-tight text-zinc-50 md:text-5xl">
            Let&apos;s design a website that your sales team will thank you for.
          </h4>
          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="mailto:hello@peakdigital.co"
              className="rounded-full bg-zinc-50 px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-zinc-950 transition hover:bg-zinc-200"
            >
              hello@peakdigital.co
            </a>
            <a
              href="#"
              className="rounded-full border border-zinc-400 px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] text-zinc-100 transition hover:border-zinc-100"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
