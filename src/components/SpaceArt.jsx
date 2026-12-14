import './SpaceArt.css'
import { projects } from '../data/content'
import jupiter from '../assets/backgrounds/jupiter.png'
import moon from '../assets/backgrounds/moon.png'
// import nebula from '../assets/backgrounds/nebula.png' 
import quasar from '../assets/backgrounds/quasar.png'
import satellite from '../assets/backgrounds/satellitev3.png'
import earth from '../assets/backgrounds/earth.png'

// One art image, placed and sized in art pixels (x, y, w are numbers of art pixels).
// --px comes from the parent, so the image grows with the rest of the cockpit.
// className is optional: pass one to give a single picture its own CSS (like Earth's bob).
function ArtImage({ src, x, y, w, className = '' }) {
  return (
    <img
      className={`space-art-img ${className}`}
      src={src}
      alt=""                       // decoration only, so screen readers skip it
      style={{ '--x': x, '--y': y, '--w': w }}
    />
  )
}

// Where each moon goes, as percentages of the moon area (the visible part of the
// left column). Moons are spread evenly from top to bottom, whatever the count,
// and zig-zag between two columns next to Jupiter.
// Add a project in content.js and a new moon shows up on its own.
function moonPosition(index, count) {
  const left = index % 2 === 0 ? 64 : 86        // % of the column's width
  const top = ((index + 0.5) / count) * 100     // % of the moon area's height: centre of each slot
  return { left: `${left}%`, top: `${top}%` }
}

// The picture on the left side of the screen for each page.
// `style` carries --px from App. A page with no picture here just shows the stars.
// isFadingOut comes from App: true while the old page fades away (see intro.css).
export default function SpaceArt({ pageId, isFadingOut, style }) {
  let art = null

  if (pageId === 'about') {
    // Earth, 104x104 art pixels (a 100-pixel globe plus its 1-pixel atmosphere ring).
    // The "earth" class (SpaceArt.css) adds the slow bob, not a real rotation.
    art = <ArtImage src={earth} x={12} y={22} w={104} className="earth" />
  } else if (pageId === 'projects') {
    art = (
      <>
        <ArtImage src={jupiter} x={0} y={0} w={70} />
        <div className="moons">
          {projects.map((project, index) => (
            <img
              key={project.title}
              className="moon"
              src={moon}
              alt=""
              style={moonPosition(index, projects.length)}
            />
          ))}
        </div>
      </>
    )
  } else if (pageId === 'skills') {
    art = <ArtImage src={quasar} x={6} y={24} w={119} />
    // To go back to the nebula: art = <ArtImage src={nebula} x={16} y={10} w={85} />
  } else if (pageId === 'contact') {
    art = <ArtImage src={satellite} x={8} y={34} w={110} />
  }

  if (!art) return null // nothing to draw on this page

  return (
    <div className={isFadingOut ? 'space-art fading-out' : 'space-art'} style={style}>
      {art}
    </div>
  )
}
