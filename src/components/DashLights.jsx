import { useEffect, useState } from 'react'
import './DashLights.css'
import { dashLights, LIGHT_COLORS } from '../data/dashLights'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const PALETTE = Object.values(LIGHT_COLORS)
const STEP_MS = 450       // how often we think about changing a light
const CHANGE_CHANCE = 0.6 // ...and how likely it is that one actually changes then

// Small coloured squares laid over the lights painted on the dashboard.
// It lives inside the .cockpit box, so its numbers are in art pixels and the
// cockpit's scale() blows it up together with the dashboard picture.
export default function DashLights() {
  // State: one colour per light. Starts with the colours from the picture.
  const [colors, setColors] = useState(() => dashLights.map((light) => light.color))
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return   // keep the lights still

    const timer = setInterval(() => {
      if (Math.random() > CHANGE_CHANCE) return
      // Pick a random light and give it a different colour.
      // We pass a function to setColors: React hands us the latest colours,
      // and we return a NEW array (never change the old one in place,
      // or React won't notice anything changed).
      setColors((old) => {
        const i = Math.floor(Math.random() * old.length)
        const choices = PALETTE.filter((c) => c !== old[i])
        const next = [...old]
        next[i] = choices[Math.floor(Math.random() * choices.length)]
        return next
      })
    }, STEP_MS)

    return () => clearInterval(timer)
  }, [reducedMotion])

  return (
    <div className="dash-lights" aria-hidden="true">
      {dashLights.map((light, i) => (
        <span
          key={`${light.x},${light.y}`}
          className="dash-light"
          style={{
            left: light.x,
            top: light.y,
            width: light.size,
            height: light.size,
            backgroundColor: colors[i],
          }}
        />
      ))}
    </div>
  )
}
