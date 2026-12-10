import './FrameParts.css'
import { frameParts } from '../data/frameParts'

// Draws each cockpit piece from frameParts.js, scaled by whole numbers like the dashboard.
export default function FrameParts({ scale }) {
  return (
    <>
      {frameParts.map((part) => (
        <img
          key={part.id}
          className="frame-part"
          src={part.src}
          alt=""                     // decoration only, so screen readers skip it
          style={{
            [part.side]: part.x * scale,   // becomes left: ... or right: ...
            top: part.y * scale,
            width: part.w * scale,
            height: part.h * scale,
          }}
        />
      ))}
    </>
  )
}
