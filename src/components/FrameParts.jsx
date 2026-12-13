import './FrameParts.css'
import { frameParts } from '../data/frameParts'
import WritingScreen from './WritingScreen'

export default function FrameParts({ scale }) {
  return (
    <>
      {frameParts.map((part) => {
        // e.g. "frame-part enter-from-left": intro.css slides it in from that edge
        const className = `frame-part enter-from-${part.enterFrom}`
        const style = {
          [part.side]: part.x * scale,   // becomes left: ... or right: ...
          // yPercent: a % of the window's height. Otherwise y, in art pixels.
          top: part.yPercent !== undefined ? `${part.yPercent}%` : part.y * scale,
          width: part.w * scale,
          height: part.h * scale,
        }

        // Parts with a `writing` entry get the animated screen; the rest stay a plain picture
        if (part.writing) {
          return <WritingScreen key={part.id} part={part} className={className} style={style} />
        }
        return (
          <img
            key={part.id}
            className={className}
            src={part.src}
            alt=""                     // decoration only, so screen readers skip it
            style={style}
          />
        )
      })}
    </>
  )
}
