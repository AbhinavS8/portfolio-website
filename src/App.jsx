import { useState, useEffect } from 'react'
import './App.css'
import NavPanel from './components/NavPanel'
import { pages } from './data/pages'

const DASH_WIDTH = 358 // native width of dashboard.png

function getScale() {
  // Whole numbers only, so every art pixel stays the same size and looks crisp
  return Math.max(1, Math.floor(window.innerWidth / DASH_WIDTH))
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

  return (
    <>
      {/* The frame: --px is one art pixel in screen pixels, so the CSS can size it in whole art pixels */}
      <div className="frame" style={{ '--px': `${scale}px` }} />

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
