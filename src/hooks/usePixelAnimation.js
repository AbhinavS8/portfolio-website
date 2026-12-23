import { useEffect } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion'

// Load every picture in `sources`, and resolve once they're all ready
function loadImages(sources) {
  return Promise.all(
    sources.map(
      (src) =>
        new Promise((resolve, reject) => {
          const img = new Image()
          img.onload = () => resolve(img)
          img.onerror = reject
          img.src = src
        }),
    ),
  )
}

// A custom hook that plays a pixel animation on a <canvas>.
//   canvasRef: a ref to the canvas (from useRef in the component)
//   effect:    one of the files in src/effects. It lists its pictures (sources),
//              how many frames a second to draw (fps), and a setup() function
//              that returns draw(frame), which hands back the pixels for that frame.
// Everything happens inside useEffect, because it touches the real canvas,
// which only exists after React has put the component on the page.
export default function usePixelAnimation(canvasRef, effect) {
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    let cancelled = false // set by the cleanup, in case we leave before the pictures load
    let timer = null

    loadImages(effect.sources).then((images) => {
      if (cancelled) return
      const ctx = canvasRef.current.getContext('2d')
      const draw = effect.setup(images)
      let frame = 0
      ctx.putImageData(draw(frame), 0, 0)
      // Less motion asked for: keep the first frame and stop there
      if (reducedMotion) return
      timer = setInterval(() => {
        frame += 1
        ctx.putImageData(draw(frame), 0, 0)
      }, 1000 / effect.fps)
    })

    // Cleanup: runs when the page changes and this canvas goes away.
    // Without it the timer would keep drawing into a canvas nobody can see.
    return () => {
      cancelled = true
      clearInterval(timer)
    }
  }, [canvasRef, effect, reducedMotion])
}
