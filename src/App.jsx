import { useState, useEffect } from 'react'
import './App.css'
import NavPanel from './components/NavPanel'
import SpaceArt from './components/SpaceArt'
import FrameParts from './components/FrameParts'
import DashLights from './components/DashLights'
import { pages } from './data/pages'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import './pages/Pages.css'
import './intro.css'   // the start-up animation: parts slide in, then the text flickers on

// Which component to show for each page id in pages.js
const PAGE_COMPONENTS = {
  about: About,
  projects: Projects,
  skills: Skills,
  contact: Contact,
}

// Pages that have a picture on the left (see SpaceArt.jsx); their text moves to the right
const PAGES_WITH_ART = ['projects', 'skills', 'contact']

// Page-switch speed: change these two numbers to make it faster or slower.
// They're handed to the CSS as --fade and --stagger
const FADE_MS = 600     // how long the text flickers in/out, or the picture takes to fade
const STAGGER_MS = 300  // the gap between the picture and the text
// How long the old page takes to disappear: the text fades, then the picture
// starts STAGGER_MS later and takes FADE_MS. Only then is the new page swapped in.
const FADE_OUT_MS = FADE_MS + STAGGER_MS

const DASH_WIDTH = 358 // native width of dashboard.png

function getScale() {
  // Any number, not just whole ones, so everything grows and shrinks smoothly with the window.
  return Math.max(1, window.innerWidth / DASH_WIDTH)
}

function App() {
  const [scale, setScale] = useState(getScale())
  // Which nav panel is selected. Starts on 'about'; holds a page id from pages.js.
  // It changes the moment you click, so the panel lights up straight away.
  const [selectedId, setSelectedId] = useState('about')
  // Which page is actually on the screen. It lags behind selectedId
  const [shownId, setShownId] = useState('about')

  // No extra "isFading" state needed: we can work it out from the two above.
  // If they differ, you've clicked a new page and the old one should fade out.
  const isFadingOut = selectedId !== shownId

  // While fading out, wait until the text AND the picture are gone, then swap in
  // the new page. Taking it off isFadingOut makes everything fade back in.
  // useEffect runs after a render whenever something in [isFadingOut, selectedId] changes.
  useEffect(() => {
    if (!isFadingOut) return
    const timer = setTimeout(() => setShownId(selectedId), FADE_OUT_MS)
    // if you click another panel mid-fade, React cancels this timer
    return () => clearTimeout(timer)
  }, [isFadingOut, selectedId])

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
  const CurrentPage = PAGE_COMPONENTS[shownId]

  // One art pixel in screen pixels, as a CSS variable the stylesheets can use
  const pxStyle = {
    '--px': `${scale}px`,
    '--fade': `${FADE_MS}ms`,
    '--stagger': `${STAGGER_MS}ms`,
  }

  return (
    <>
      {/* Stars behind every page. It comes first, so everything after it is drawn on top. */}
      <div className="starfield" style={pxStyle} />

      {/* The picture for the open page (nothing for About) */}
      {/* isFadingOut: the picture fades out and back in together with the text */}
      <SpaceArt pageId={shownId} isFadingOut={isFadingOut} style={pxStyle} />

      {/* The frame: --px is one art pixel in screen pixels, so the CSS can size it in whole art pixels */}
      <div className="frame" style={{ '--px': `${scale}px` }} />

      {/* The screen inside the window, showing whichever page is selected */}
      {/* "with-art" pushes the text to the right when the page has a picture.
          "fading-out" here makes the outline flicker out with the text (intro.css).
          The `${...}` is a template string: JavaScript fills in each ${} part. */}
      <section
        className={`screen ${PAGES_WITH_ART.includes(shownId) ? 'with-art' : ''} ${isFadingOut ? 'fading-out' : ''}`}
        style={pxStyle}
      >
        {/* Flickers out when you pick another page, then back in with the new one (intro.css) */}
        <div className={isFadingOut ? 'page fading-out' : 'page'}>
          <CurrentPage />
        </div>
        {/* The hologram outline. It's its own element, after .page, so it's drawn on
            top of the text and never gets covered by cards (Pages.css). */}
        <div className="screen-outline" />
      </section>

      {/* Cockpit pieces on top of the frame. Comes after the screen so it draws over it. */}
      <FrameParts scale={scale} />

    {/* "enter-from-bottom" (intro.css) slides the dashboard up from below on first load.
        --px is passed too, so the CSS knows how tall the scaled-up dashboard is. */}
    <main
      className="cockpit enter-from-bottom"
      style={{ transform: `scale(${scale})`, '--px': `${scale}px` }}
    >
      {/* The blinking lights on the dashboard (DashLights.jsx) */}
      <DashLights />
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
