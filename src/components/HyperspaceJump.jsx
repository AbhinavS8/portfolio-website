import { useEffect, useRef, useState } from 'react'
import './HyperspaceJump.css'
import { HYPERSPACE_CLIP, HYPERSPACE_ENABLED, HYPERSPACE_SPEED } from '../data/hyperspace'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

// import.meta.env.BASE_URL is Vite's way of saying "where the site lives",
// usually '/'. Building the path with it means the clip still loads if the
// site is ever hosted in a sub-folder (like GitHub Pages).
const clipUrl = `${import.meta.env.BASE_URL}videos/hyperspace/${HYPERSPACE_CLIP}`

// Plays the hyperspace clip in the windshield during a page switch.
// `jumping` comes from App: it turns true once the old page's text and picture
// have both faded out, and false when the new page is swapped in.
export default function HyperspaceJump({ jumping }) {
  // useRef gives us a handle on the real <video> element in the page, so we can
  // call its play() method. Changing a ref doesn't re-render the component.
  const videoRef = useRef(null)
  // Whether the clip is on screen right now (drives the fade in/out in the CSS)
  const [visible, setVisible] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  // When a jump starts, rewind and play. If it's cut short (you clicked
  // another panel mid-jump), stop the clip and hide it.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!jumping) {
      video.pause()
      return
    }
    video.currentTime = 0
    video.playbackRate = HYPERSPACE_SPEED
    // play() returns a Promise. It can be refused (some browsers block video
    // until the visitor has interacted), so catch that and just skip the effect.
    video.play().catch(() => {})
  }, [jumping])

  // Hooks always have to run, in the same order, on every render, so the early
  // return for "don't show anything" comes after them, never before.
  if (!HYPERSPACE_ENABLED || reducedMotion) return null

  return (
    <video
      ref={videoRef}
      // Only shown while App says we're jumping AND the clip is actually playing
      className={jumping && visible ? 'hyperspace visible' : 'hyperspace'}
      src={clipUrl}
      muted          // browsers only let a video play from code if it's muted
      playsInline    // iPhones would otherwise open it fullscreen
      preload="auto" // download it up front, so the first jump isn't late
      aria-hidden="true"
      onPlaying={() => setVisible(true)}  // it has really started: fade it in
      onEnded={() => setVisible(false)}   // the clip finished: fade it out
    />
  )
}
