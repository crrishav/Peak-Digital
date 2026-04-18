export default function NavBar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-16 pt-4 pb-2 pointer-events-auto">
      <div className="font-['Bricolage_Grotesque'] text-2xl font-extrabold tracking-widest text-[#F0F0F0]">
        PD<span className="text-zinc-500">.</span>
      </div>
      <div className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 translate-x-4 md:translate-x-8">
        <a href="#" className="hover:text-white transition-colors duration-300">About</a>
        <a href="#" className="hover:text-white transition-colors duration-300">Expertise</a>
        <a href="#" className="hover:text-white transition-colors duration-300">Process</a>
      </div>
      <a href="#" className="border border-white/20 rounded-full px-6 py-2 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-all duration-300">
        Let's Talk
      </a>
    </nav>
  )
}
