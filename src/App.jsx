import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import { HOME_SECTIONS } from './home-sections'
import { startMotion } from './motion/start'

// Used by `npm run dev` only. The production build pre-renders the same
// sections one by one (src/entry-server.jsx).
export default function App() {
  useEffect(() => startMotion(), [])
  return (
    <>
      <Navbar />
      <main>
        {HOME_SECTIONS.map(([name, Section]) => (
          <Section key={name} />
        ))}
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}
