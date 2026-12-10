import { useState, useEffect } from 'react'
import './App.css'
import NavPanel from './components/NavPanel'
import FrameParts from './components/FrameParts'
import { pages } from './data/pages'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import './pages/Pages.css'

// Which component to show for each page id in pages.js
const PAGE_COMPONENTS = {
  about: About,
  projects: Projects,
  skills: Skills,
  contact: Contact,
}

const DASH_WIDTH = 358 // native width of dashboard.png

function getScale() {
  // Any number, not just whole ones, so everything grows and shrinks smoothly with the window.
  // Trade-off: at in-between sizes some art pixels end up 1 screen pixel wider than others.
  // For perfectly even pixels, wrap it in Math.floor() again (it then jumps between sizes).
  return Math.max(1, window.innerWidth / DASH_WIDTH)
}

function App() {
  const [scale, setScale] = useState(getScale())
  // Which nav panel is selected. Starts on 'about'; holds a page id from pages.js.
  const [selectedId, setSelectedId] = useState('about')

  useEffect(() => {
    function handleResize() {
      // console.log(window.innerWidth)
      setScale(getScale())
    }
    window.addEventListener('resize', handleResize)
    // Cleanup: React runs this when the component unmounts
    return () => window.removeEventListener('resize', handleResize)
  }, []) // [] = set the listener up once, after the first render

  // Look up the component for the selected page. Capitalised so JSX treats it as a component.
  const CurrentPage = PAGE_COMPONENTS[selectedId]

  return (
    <>
      {/* The frame: --px is one art pixel in screen pixels, so the CSS can size it in whole art pixels */}
      <div className="frame" style={{ '--px': `${scale}px` }} />

      {/* The screen inside the window, showing whichever page is selected */}
      <section className="screen" style={{ '--px': `${scale}px` }}>
        <CurrentPage />
      </section>

      {/* Cockpit pieces on top of the frame. Comes after the screen so it draws over it. */}
      <FrameParts scale={scale} />

    <main className="cockpit" style={{ transform: `scale(${scale})` }}>
      {pages.map((page) => (
        <NavPanel
          key={page.id}        
          title={page.title}   
          pos={page.pos}
          isSelected={page.id === selectedId}       // true for just one panel
          onSelect={() => setSelectedId(page.id)}   // clicking makes this one selected
        />
      ))}
    </main>
    </>
  )
}

export default App
