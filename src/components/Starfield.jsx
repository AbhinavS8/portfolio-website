import './Starfield.css'
import { twinkleStars } from '../data/twinkleStars'

// Every star gets its own rhythm, worked out from its place in the list, so
// they don't fall into step. One twinkle per cycle, and a cycle is 14 to 32 seconds.
// The negative delay starts each star partway through its cycle.
function twinkleTiming(index) {
  const seconds = 14 + ((index * 7) % 19)
  return {
    animationDuration: `${seconds}s`,
    animationDelay: `${-((index * 5.3) % seconds)}s`,
  }
}

// The stars behind every page (the picture itself is set in SpaceArt.css).
// isJumping comes from App: true during the hyperspace jump, when all stars are hidden.
// `style` carries --px, the size of one art pixel.
export default function Starfield({ isJumping, style }) {
  return (
    <div className={isJumping ? 'starfield no-stars' : 'starfield'} style={style}>
      {/* `condition && something` only renders the something when the condition is true */}
      {!isJumping &&
        twinkleStars.map((star, index) => (
          <span
            key={`${star.x},${star.y}`}
            className="twinkle"
            style={{ '--x': star.x, '--y': star.y, ...twinkleTiming(index) }}
          />
        ))}
    </div>
  )
}
