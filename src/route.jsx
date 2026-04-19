import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout.jsx'
import App from './App.jsx'
import About from './pages/About.jsx'
import Expertise from './pages/Expertise.jsx'
import Process from './pages/Process.jsx'
import Work from './pages/Work.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <App />,
      },
      {
        path: '/work',
        element: <Work />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/expertise',
        element: <Expertise />,
      },
      {
        path: '/process',
        element: <Process />,
      }
    ]
  }
])
