import surface from '../assets/backgrounds/earth-surface.png'
import cloudMap from '../assets/backgrounds/earth-clouds.png'
import { getPixels, setColor } from './pixels'

// Earth with clouds drifting around it.
// earth-surface.png is the globe with no clouds. earth-clouds.png is a flat
// map of the whole world's clouds (like a world map, 720 x 360). Each frame we
// work out which spot on that map every pixel of the globe is looking at, and
// slide the map one degree east, so the clouds travel across the globe.
// The numbers match scripts/make_earth.py, which drew the globe.

const SIZE = 104            // picture size in art pixels
const RADIUS = 50           // the globe itself (the rest is the atmosphere ring)
const VIEW_LAT = 12         // the point of the Earth facing us: over India
const VIEW_LON = 62
const DEGREES_PER_FRAME = 2 // how far the clouds move each frame
const LIGHT = normalise([-0.55, 0.5, 0.67]) // sunlight from the upper left

// Cloud colours, darkest (night side) to brightest (facing the sun)
const CLOUD = [[90, 104, 124], [150, 166, 184], [206, 218, 230], [244, 248, 252]]
// The sea colours, so thin haze can lighten the sea by one step
const OCEAN = [[14, 34, 74], [22, 56, 112], [34, 88, 150], [58, 124, 184]]
const ICE = [[96, 110, 128], [160, 176, 192], [210, 222, 232], [240, 246, 250]]

function normalise(v) {
  const len = Math.hypot(...v)
  return v.map((n) => n / len)
}

const toRad = (deg) => (deg * Math.PI) / 180
const sameColor = (data, i, [r, g, b]) =>
  data[i * 4] === r && data[i * 4 + 1] === g && data[i * 4 + 2] === b

function setup([surfaceImg, cloudImg]) {
  const ground = getPixels(surfaceImg)
  const clouds = getPixels(cloudImg)
  const mapW = clouds.width
  const mapH = clouds.height

  // Done once: for every pixel on the globe, where on the map it looks,
  // and how brightly it's lit (0 to 3)
  const globe = []
  for (let py = 0; py < SIZE; py++) {
    for (let px = 0; px < SIZE; px++) {
      const x = (px + 0.5 - SIZE / 2) / RADIUS
      const y = -(py + 0.5 - SIZE / 2) / RADIUS
      if (x * x + y * y > 1) continue // off the globe
      const z = Math.sqrt(1 - x * x - y * y)
      // Tip the sphere so VIEW_LAT faces us, then read off latitude and longitude
      const y1 = y * Math.cos(toRad(VIEW_LAT)) + z * Math.sin(toRad(VIEW_LAT))
      const z1 = -y * Math.sin(toRad(VIEW_LAT)) + z * Math.cos(toRad(VIEW_LAT))
      const lat = (Math.asin(Math.min(1, Math.max(-1, y1))) * 180) / Math.PI
      const lon = (Math.atan2(x, z1) * 180) / Math.PI + VIEW_LON
      const light = x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2]
      const level = light > 0.72 ? 3 : light > 0.42 ? 2 : light > 0.12 ? 1 : 0
      const i = py * SIZE + px
      globe.push({
        i,
        row: Math.min(mapH - 1, Math.max(0, Math.floor(((90 - lat) / 180) * mapH))),
        lon,
        level,
        isSea: OCEAN.some((c) => sameColor(ground.data, i, c)),
        isIce: ICE.some((c) => sameColor(ground.data, i, c)),
      })
    }
  }

  // Run every frame: start from the bare globe, then paint the clouds on
  return function draw(frame) {
    const out = new ImageData(new Uint8ClampedArray(ground.data), SIZE, SIZE)
    const shift = frame * DEGREES_PER_FRAME
    for (const p of globe) {
      // The map starts at 180°W, hence + 180. The % keeps it within 0..360 as it wraps.
      const lon = (((p.lon - shift + 180) % 360) + 360) % 360
      const col = Math.floor((lon / 360) * mapW) % mapW
      const cloud = clouds.data[(p.row * mapW + col) * 4] // red channel: 255, 128 or 0
      if (cloud === 255 && !p.isIce) {
        setColor(out.data, p.i, CLOUD[p.level])
      } else if (cloud === 128 && p.isSea && p.level > 0) {
        setColor(out.data, p.i, OCEAN[Math.min(3, p.level + 1)]) // thin haze
      }
    }
    return out
  }
}

export default {
  sources: [surface, cloudMap],
  width: SIZE,
  height: SIZE,
  fps: 0.5, // one frame every 2 seconds, like the dashboard lights. 2 degrees a
            // frame = 1 degree a second: one trip around the world takes 6 minutes
  setup,
}
