import { useRef } from 'react'
import usePixelAnimation from '../hooks/usePixelAnimation'

// Like ArtImage in SpaceArt.jsx, but a <canvas> that redraws its pixels a few
// times a second. `effect` is one of the files in src/effects; it decides what
// moves. x, y and w are in art pixels, just like ArtImage.
export default function AnimatedArt({ effect, x, y, w, className = '' }) {
  // useRef gives us a box that React fills with the real <canvas> element
  // once it's on the page (the ref={canvasRef} below), so the hook can draw on it
  const canvasRef = useRef(null)
  usePixelAnimation(canvasRef, effect)

  return (
    <canvas
      ref={canvasRef}
      className={`space-art-img ${className}`}
      width={effect.width}    // the canvas's own pixels: one per art pixel
      height={effect.height}  // CSS then scales it up, like the PNGs
      aria-hidden="true"      // decoration only
      style={{ '--x': x, '--y': y, '--w': w }}
    />
  )
}
