import './SpaceArt.css'
import { projects } from '../data/content'
import AnimatedArt from './AnimatedArt'
import earthClouds from '../effects/earthClouds'
import jupiterSwirl from '../effects/jupiterSwirl'
import quasarBeam from '../effects/quasarBeam'
import moon from '../assets/backgrounds/moon.png'
// import nebula from '../assets/backgrounds/nebula.png'
import satellite from '../assets/backgrounds/satellitev3.png'

// One art image, placed and sized in art pixels (x, y, w are numbers of art pixels).
// --px comes from the parent, so the image grows with the rest of the cockpit.
// className is optional: pass one to give a single picture its own CSS.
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

// Where the satellite sits, and its blinking lights, all in art pixels.
// The lights' x and y are measured on the satellite picture itself (110 x 81),
// so they stay on it if you move it: change SATELLITE.x / y and they follow.
// delay staggers them so they don't all flash at once.
const SATELLITE = { x: 8, y: 34, w: 110 }
const SATELLITE_LIGHTS = [
  { x: 22, y: 23, color: '#ff5a4a', delay: 0 },    // body, red
  { x: 27, y: 28, color: '#7dffb0', delay: 1.1 },  // body, green
  { x: 99, y: 70, color: '#c8f7ff', delay: 0.5 },  // tip of the long antenna, pale blue
]

// Where each moon goes, as percentages of the moon area (the visible part of the
// left column). Moons are spread evenly from top to bottom, whatever the count,
// and zig-zag between two columns next to Jupiter.
// Add a project in content.js and a new moon shows up on its own.
// The negative animation delay starts each moon partway through its bob,
// so they don't all move up and down together.
function moonPosition(index, count) {
  const left = index % 2 === 0 ? 64 : 86        // % of the column's width
  const top = ((index + 0.5) / count) * 100     // % of the moon area's height: centre of each slot
  return { left: `${left}%`, top: `${top}%`, animationDelay: `${-index * 1.7}s` }
}

// The picture on the left side of the screen for each page.
// `style` carries --px from App. A page with no picture here just shows the stars.
// isFadingOut comes from App: true while the old page fades away (see intro.css).
// Earth, Jupiter and the quasar are AnimatedArt (a canvas redrawn a few times a
// second, see src/effects); the moons and the satellite's lights are plain CSS.
export default function SpaceArt({ pageId, isFadingOut, style }) {
  let art = null

  if (pageId === 'about') {
    // Earth, 104x104 art pixels (a 100-pixel globe plus its 1-pixel atmosphere ring).
    // The "earth" class (SpaceArt.css) adds the slow bob.
    art = <AnimatedArt effect={earthClouds} x={12} y={22} w={104} className="earth" />
  } else if (pageId === 'projects') {
    art = (
      <>
        <AnimatedArt effect={jupiterSwirl} x={0} y={0} w={70} />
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
    art = <AnimatedArt effect={quasarBeam} x={6} y={24} w={119} />
    // To go back to the nebula: art = <ArtImage src={nebula} x={16} y={10} w={85} />
  } else if (pageId === 'contact') {
    art = (
      // One wrapper around the satellite and its lights, so they bob together
      <div className="satellite">
        <ArtImage src={satellite} x={SATELLITE.x} y={SATELLITE.y} w={SATELLITE.w} />
        {SATELLITE_LIGHTS.map((light) => (
          <span
            key={`${light.x},${light.y}`}  // any value that's unique within the list
            className="blink-light"
            style={{
              '--x': SATELLITE.x + light.x,
              '--y': SATELLITE.y + light.y,
              '--color': light.color,
              animationDelay: `${light.delay}s`,
            }}
          />
        ))}
      </div>
    )
  }

  if (!art) return null // nothing to draw on this page

  return (
    <div className={isFadingOut ? 'space-art fading-out' : 'space-art'} style={style}>
      {art}
    </div>
  )
}
