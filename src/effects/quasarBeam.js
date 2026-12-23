import quasar from '../assets/backgrounds/quasar.png'
import { getPixels } from './pixels'

// The bright area around the quasar's black hole slowly glows brighter, then
// dims again. The black hole, the outer disc and the long beam never change.
// To keep the picture's own look, a pixel doesn't just get whiter or greyer:
// it moves towards the next lighter or darker colour in the list below.

const WIDTH = 119
const HEIGHT = 91
// The glowing area: an oval around the black hole, in art pixels.
// The glow is strongest in the middle and fades to nothing at the oval's edge.
const GLOW = { x: 60, y: 39, width: 26, height: 15 } // width and height are from the middle to the edge
const FRAMES_PER_LOOP = 10 // at one frame every 2 seconds, one pulse every 20 seconds
const BRIGHTEN = 1         // at its brightest: 1 = all the way to the next lighter colour
const DIM = 1              // at its dimmest: 1 = all the way to the next darker colour

// The quasar's glowing colours, darkest to brightest, taken from quasar.png.
// Any other colour (like the black hole's dark reds) is left alone.
const COLORS = [
  [205, 115, 59],  // orange
  [225, 173, 83],  // gold
  [237, 215, 131], // pale gold
  [251, 235, 190], // cream
  [255, 255, 250], // white
]

function setup([img]) {
  const src = getPixels(img)
  // Done once: find the pixels that glow, and how strongly (0 to 1)
  const glowing = []
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const dx = (x + 0.5 - GLOW.x) / GLOW.width
      const dy = (y + 0.5 - GLOW.y) / GLOW.height
      const strength = 1 - (dx * dx + dy * dy)
      if (strength <= 0) continue // outside the oval
      const i = y * WIDTH + x
      const level = COLORS.findIndex((color) => color.every((c, k) => c === src.data[i * 4 + k]))
      if (level === -1) continue // not one of the glowing colours
      glowing.push({
        i,
        strength,
        color: COLORS[level],
        lighter: COLORS[Math.min(level + 1, COLORS.length - 1)],
        darker: COLORS[Math.max(level - 1, 0)],
      })
    }
  }

  return function draw(frame) {
    const out = new ImageData(new Uint8ClampedArray(src.data), WIDTH, HEIGHT)
    // glow goes 1 -> -1 -> 1 over one loop: 1 is brightest, 0 is the
    // picture's own colours, -1 is dimmest
    const glow = Math.cos((2 * Math.PI * (frame % FRAMES_PER_LOOP)) / FRAMES_PER_LOOP)
    for (const { i, strength, color, lighter, darker } of glowing) {
      const target = glow > 0 ? lighter : darker
      const amount = Math.abs(glow) * strength * (glow > 0 ? BRIGHTEN : DIM)
      for (let k = 0; k < 3; k++) { // red, green, blue
        out.data[i * 4 + k] = color[k] + (target[k] - color[k]) * amount
      }
    }
    return out
  }
}

// fps 0.5 = one frame every 2 seconds, like the dashboard lights
export default { sources: [quasar], width: WIDTH, height: HEIGHT, fps: 0.5, setup }
