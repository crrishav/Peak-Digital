import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NavBar from './navBar.jsx'
import Footer from './footer.jsx'

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
