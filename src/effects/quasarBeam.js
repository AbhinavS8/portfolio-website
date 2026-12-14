import quasar from '../assets/backgrounds/quasar.png'
import { getPixels } from './pixels'

// The quasar's beam (the thin line through the middle) slowly pulses: it
// pulls back in a little and dims, then grows out to full length and brightens.
// We find the beam's pixels once, then each frame hide the ones past the
// current length and brighten or dim the rest.

const WIDTH = 119
const HEIGHT = 91
const CORE = [61.5, 35.5] // the bright centre, in art pixels
// The two halves of the beam: where each ends, and how far from the core it
// leaves the disc (the part inside the disc never moves)
const BEAMS = [
  { tip: [89.5, 0.5], start: 21 },
  { tip: [14.5, 90.5], start: 30 },
]
const SHORTEST = 0.75         // how far it pulls back: 75% of the outside part stays
const FRAMES_PER_LOOP = 10    // at one frame every 2 seconds, one pulse every 20 seconds
const BRIGHTEN = 0.3          // at full length: move each beam pixel 30% of the way to white
const DIM = 0.2               // pulled in: darken each beam pixel by 20%

function setup([img]) {
  const src = getPixels(img)
  // For each pixel of the beam outside the disc: where it is, and how far
  // along its half it sits (0 = where it leaves the disc, 1 = the tip)
  const beam = []
  for (const { tip, start } of BEAMS) {
    const length = Math.hypot(tip[0] - CORE[0], tip[1] - CORE[1])
    const dir = [(tip[0] - CORE[0]) / length, (tip[1] - CORE[1]) / length]
    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        const i = y * WIDTH + x
        if (src.data[i * 4 + 3] === 0) continue
        const dx = x + 0.5 - CORE[0]
        const dy = y + 0.5 - CORE[1]
        const along = dx * dir[0] + dy * dir[1]
        const across = Math.abs(dx * dir[1] - dy * dir[0])
        if (across >= 1.3 || along < 2) continue // not on this half of the beam
        if (along > start) {
          // Outside the disc: this part grows, shrinks, brightens and dims
          beam.push({ i, t: (along - start) / (length - start) })
        } else if (Math.min(src.data[i * 4], src.data[i * 4 + 1], src.data[i * 4 + 2]) >= 180) {
          // Inside the disc, only the near-white streak pixels brighten and dim
          // (t = 0 means it's never hidden), so the disc itself doesn't get a stripe
          beam.push({ i, t: 0 })
        }
      }
    }
  }

  return function draw(frame) {
    const out = new ImageData(new Uint8ClampedArray(src.data), WIDTH, HEIGHT)
    // 0 -> 1 -> 0 over one loop, eased so it lingers at full length and fully in
    const wave = (1 - Math.cos((2 * Math.PI * (frame % FRAMES_PER_LOOP)) / FRAMES_PER_LOOP)) / 2
    const reach = 1 - (1 - SHORTEST) * wave
    for (const p of beam) {
      if (p.t > reach) {
        out.data[p.i * 4 + 3] = 0 // past the end: make it see-through
        continue
      }
      // wave 0 = fully out, so brightest; wave 1 = pulled in, so dimmest
      for (let k = 0; k < 3; k++) {
        const c = src.data[p.i * 4 + k]
        const bright = c + (255 - c) * BRIGHTEN * (1 - wave)
        out.data[p.i * 4 + k] = bright * (1 - DIM * wave)
      }
    }
    return out
  }
}

// fps 0.5 = one frame every 2 seconds, like the dashboard lights
export default { sources: [quasar], width: WIDTH, height: HEIGHT, fps: 0.5, setup }
