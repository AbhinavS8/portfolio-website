import './SpaceArt.css'
import { projects } from '../data/content'
import jupiter from '../assets/backgrounds/jupiter.png'
import moon from '../assets/backgrounds/moon.png'
// import nebula from '../assets/backgrounds/nebula.png' 
import quasar from '../assets/backgrounds/quasar.png'
import satellite from '../assets/backgrounds/satellitev3.png'

// One art image, placed and sized in art pixels (x, y, w are numbers of art pixels).
// --px comes from the parent, so the image grows with the rest of the cockpit.
function ArtImage({ src, x, y, w }) {
  return (
    <img
      className="space-art-img"
      src={src}
      alt=""                       // decoration only, so screen readers skip it
      style={{ '--x': x, '--y': y, '--w': w }}
    />
  )
}

// Where each moon goes: a zig-zag column next to Jupiter, one moon per project.
// Add a project in content.js and a new moon shows up on its own.
function moonPosition(index) {
  return { x: 84 + (index % 2) * 20, y: 14 + index * 24 }
}

// The picture on the left side of the screen for each page.
// `style` carries --px from App. A page with no picture here (About) just shows the stars.
// isFadingOut comes from App: true while the old page fades away (see intro.css).
export default function SpaceArt({ pageId, isFadingOut, style }) {
  let art = null

  if (pageId === 'projects') {
    art = (
      <>
        <ArtImage src={jupiter} x={0} y={0} w={70} />
        {projects.map((project, index) => {
          const { x, y } = moonPosition(index)
          return <ArtImage key={project.title} src={moon} x={x} y={y} w={14} />
        })}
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
