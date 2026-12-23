import jupiter from '../assets/backgrounds/jupiter.png'
import { getPixels, copyPixel } from './pixels'

// Jupiter's clouds, gently on the move:
//  - the Great Red Spot twists back and forth, more in the middle than at the
//    edge, like a slow whirlpool
//  - the cloud bands ripple one art pixel along their length
// Nothing new is drawn: every frame just moves the picture's own pixels
// around, so the colours always stay Jupiter's.

const WIDTH = 70
const HEIGHT = 150
const FRAMES_PER_LOOP = 15 // at one frame every 2 seconds: one slow swirl every 30 seconds

// The red spot is an oval, tilted to follow the bands (measured from jupiter.png)
const SPOT = { x: 22, y: 74, long: 44, short: 16, angle: (118 * Math.PI) / 180 }
const SWIRL = 0.6 // how far the middle of the spot turns, in radians (about 35°)

// Direction the bands run (up and to the right), and across them
const ALONG = [Math.cos(SPOT.angle), Math.sin(SPOT.angle)]
const ACROSS = [-ALONG[1], ALONG[0]]

function setup([img]) {
  const src = getPixels(img)
  const s = src.data
  const opaque = (x, y) =>
    x >= 0 && y >= 0 && x < WIDTH && y < HEIGHT && s[(y * WIDTH + x) * 4 + 3] > 0
  // Pixels at least 3 away from space: the dark rim at the planet's edge stays put
  const inner = (x, y) =>
    [-3, 0, 3].every((dx) => [-3, 0, 3].every((dy) => opaque(x + dx, y + dy)))

  return function draw(frame) {
    const out = new ImageData(new Uint8ClampedArray(s), WIDTH, HEIGHT)
    const phase = (2 * Math.PI * (frame % FRAMES_PER_LOOP)) / FRAMES_PER_LOOP

    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        if (!inner(x, y)) continue
        const dx = x + 0.5 - SPOT.x
        const dy = y + 0.5 - SPOT.y
        // Position in the spot's own frame, measured in "spot sizes"
        const u = (dx * ALONG[0] + dy * ALONG[1]) / SPOT.long
        const v = (dx * ACROSS[0] + dy * ACROSS[1]) / SPOT.short
        const r = Math.hypot(u, v)
        let sx, sy
        if (r < 1) {
          // Inside the spot: turn by an angle that's biggest in the middle
          const turn = SWIRL * Math.sin(phase) * (1 - r) ** 1.5
          const u2 = u * Math.cos(turn) - v * Math.sin(turn)
          const v2 = u * Math.sin(turn) + v * Math.cos(turn)
          sx = SPOT.x + u2 * SPOT.long * ALONG[0] + v2 * SPOT.short * ACROSS[0]
          sy = SPOT.y + u2 * SPOT.long * ALONG[1] + v2 * SPOT.short * ACROSS[1]
        } else {
          // Outside it: each band slides a pixel one way, then the other,
          // a little out of step with its neighbours, so a ripple runs across them
          const across = dx * ACROSS[0] + dy * ACROSS[1]
          const slide = Math.round(Math.sin(phase + across * 0.3))
          sx = x + 0.5 - slide * ALONG[0]
          sy = y + 0.5 - slide * ALONG[1]
        }
        const fx = Math.floor(sx)
        const fy = Math.floor(sy)
        if (opaque(fx, fy)) copyPixel(s, fy * WIDTH + fx, out.data, y * WIDTH + x)
      }
    }
    return out
  }
}

// fps 0.5 = one frame every 2 seconds, like the dashboard lights
export default { sources: [jupiter], width: WIDTH, height: HEIGHT, fps: 0.5, setup }
