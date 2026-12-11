import './FrameParts.css'
import { frameParts } from '../data/frameParts'

// Draws each cockpit piece from frameParts.js, scaled by whole numbers like the dashboard.
export default function FrameParts({ scale }) {
  return (
    <>
      {frameParts.map((part) => (
        <img
          key={part.id}
          // e.g. "frame-part enter-from-left": intro.css slides it in from that edge
          className={`frame-part enter-from-${part.enterFrom}`}
          src={part.src}
          alt=""                     // decoration only, so screen readers skip it
          style={{
            [part.side]: part.x * scale,   // becomes left: ... or right: ...
            // yPercent: a % of the window's height. Otherwise y, in art pixels.
            top: part.yPercent !== undefined ? `${part.yPercent}%` : part.y * scale,
            width: part.w * scale,
            height: part.h * scale,
          }}
        />
      ))}
    </>
  )
}
