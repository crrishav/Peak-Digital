export default function Footer() {
  const contactEmail = 'peakdigital.agency23@gmail.com'
  const contactPhone = '+91 8778284780'
  const whatsappHref = 'https://wa.me/918778284780'

  return (
    <footer className="relative w-full bg-black z-30 py-32 pb-12 px-6 md:px-16 lg:px-24 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-24 md:gap-32">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <h2 className="font-['Bricolage_Grotesque'] text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] text-white">
            Reach the <br /> <span className="italic text-zinc-500">Summit.</span>
          </h2>
          <div className="flex flex-col gap-4 text-zinc-400 text-lg md:text-xl font-medium md:text-right mt-4 md:mt-0 items-start md:items-end">
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Start a Project - Peak Digital')}`} className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-[0.15em] text-sm hover:bg-zinc-200 transition-colors duration-300 md:mb-2">
              Start a Project
            </a>
            <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors duration-300">{contactEmail}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">{contactPhone}</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 pt-8 border-t border-zinc-900 text-xs md:text-sm text-zinc-600 font-medium uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Peak Digital. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 md:gap-8">
            <a href="https://www.instagram.com/peeakdigital/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
