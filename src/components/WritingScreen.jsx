import { useEffect, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

// A frame part whose screen looks like it's being written on, over and over.
//
// It's two pictures stacked on top of each other:
//   1. the blank screen (an <img>): the part with its text/graph painted out
//   2. a <canvas> the same size, where we draw the text/graph back in,
//      a few art pixels at a time
// The pixels to draw come from the "ink" PNG: the same picture as the original
// but with only the text/graph left in it. Both PNGs were made from the original
// by a small script, so together they look exactly like the original part.
//
// Props:
//   part:      one entry from frameParts.js (it has a `writing` object)
//   className, style: positioning, same as the plain <img> parts get

export default function WritingScreen({ part, className, style }) {
  // useRef gives us a box that keeps the same <canvas> element between renders,
  // so the effect below can draw on it. React fills in canvasRef.current.
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const { blank, ink, mode, slant = 0, splitX, speed } = part.writing

  // Everything that draws happens in an effect: React renders the elements
  // first, then this runs and starts a timer. The cleanup function stops the
  // timer if the component goes away, or if one of [the deps] changes.
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let timer = null
    let stopped = false

    const img = new Image()
    img.src = ink
    img.onload = () => {
      if (stopped) return
      const pixels = readInkPixels(img)

      if (reducedMotion) {
        // No animation: just draw the whole thing once, like the original art
        drawPixels(ctx, pixels)
        return
      }

      // Only animate the pixels you can actually see: some parts hang off the
      // edge of the window, and typing there would just look like a pause.
      const visible = pixels.filter(isVisible(part))

      // A "group" is a run of pixels that gets written in order. Two screens
      // side by side (splitX) get a group each, so they type at the same time.
      const groups = splitX === undefined
        ? [visible]
        : [visible.filter((p) => p.x < splitX), visible.filter((p) => p.x >= splitX)]

      const animators = groups.map((g) =>
        mode === 'graph' ? graphAnimator(g) : typeAnimator(g, slant),
      )

      const tickMs = speed ?? (mode === 'graph' ? 140 : 40)
      timer = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        animators.forEach((a) => a.drawNext(ctx))
      }, tickMs)
    }

    return () => {
      stopped = true
      clearInterval(timer)
    }
  }, [ink, mode, slant, splitX, speed, part, reducedMotion])

  return (
    <div className={className} style={style}>
      <img className="frame-part-layer" src={blank} alt="" />
      {/* width/height are the canvas's own pixels: one per art pixel.
          CSS then stretches it to the part's on-screen size, crisp. */}
      <canvas ref={canvasRef} className="frame-part-layer" width={part.w} height={part.h} />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Plain helper functions. They don't use React, so they live outside the component.

// Turn the ink PNG into a list of { x, y, color } for every non-see-through pixel
function readInkPixels(img) {
  const c = document.createElement('canvas')
  c.width = img.width
  c.height = img.height
  const cx = c.getContext('2d')
  cx.drawImage(img, 0, 0)
  const data = cx.getImageData(0, 0, img.width, img.height).data // r,g,b,a,r,g,b,a,...
  const pixels = []
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      const i = (y * img.width + x) * 4
      if (data[i + 3] > 0) {
        pixels.push({ x, y, color: `rgb(${data[i]}, ${data[i + 1]}, ${data[i + 2]})` })
      }
    }
  }
  return pixels
}

// Returns a test for "is this art pixel inside the window?", worked out from
// the part's position (a negative x or y pushes it partly off-screen)
function isVisible(part) {
  const left = part.side === 'left' ? Math.max(0, -part.x) : 0
  const right = part.side === 'right' ? part.w + Math.min(0, part.x) : part.w
  const top = part.y !== undefined && part.y < 0 ? -part.y : 0
  return (p) => p.x >= left && p.x < right && p.y >= top
}

function drawPixels(ctx, pixels, color) {
  for (const p of pixels) {
    ctx.fillStyle = color ?? p.color
    ctx.fillRect(p.x, p.y, 1, 1)
  }
}

// Text: write it one pixel at a time in reading order, with a bright "cursor"
// pixel at the end. When it's all written, wait, wipe the screen, start again.
function typeAnimator(pixels, slant) {
  const ordered = readingOrder(pixels, slant)
  const HOLD = 50   // ticks to leave the finished text up
  const PAUSE = 8   // ticks of empty screen before typing again
  const cycle = ordered.length + HOLD + PAUSE
  // Start each group at a random point, so screens don't type in lockstep
  let tick = Math.floor(Math.random() * ordered.length)

  return {
    drawNext(ctx) {
      tick = (tick + 1) % cycle
      const shown = Math.min(tick, ordered.length)
      drawPixels(ctx, ordered.slice(0, shown))
      // the cursor: the last pixel written so far, drawn brighter, blinking while it waits
      const typing = tick < ordered.length
      if (shown > 0 && (typing || (tick < ordered.length + HOLD && tick % 8 < 4))) {
        drawPixels(ctx, [ordered[shown - 1]], CURSOR)
      }
    },
  }
}

// The graph: a pen sweeps across one column at a time, like an old
// oscilloscope. Ahead of the pen, a few columns are wiped clean, so the line
// is always being redrawn but never disappears completely.
function graphAnimator(pixels) {
  const GAP = 3      // how many columns ahead of the pen are blank
  // the pen goes from the graph's first column to its last, then jumps back
  const first = Math.min(...pixels.map((p) => p.x))
  const last = Math.max(...pixels.map((p) => p.x))
  let pen = first - 1
  let firstPass = true   // the very first time, the screen starts empty

  return {
    drawNext(ctx) {
      pen += 1
      if (pen > last) {
        pen = first
        firstPass = false
      }
      for (const p of pixels) {
        const ahead = p.x > pen
        if (firstPass && ahead) continue                  // not written yet
        if (ahead && p.x <= pen + GAP) continue            // the wiped gap
        drawPixels(ctx, [p], p.x === pen ? CURSOR_WARM : undefined)
      }
    },
  }
}

const CURSOR = '#e6fffb'       // near-white mint, for the text cursor
const CURSOR_WARM = '#ffe2b8'  // pale orange, for the graph's pen

// Sort pixels the way you'd read them: line by line, left to right.
// Pixels that touch belong to one "word". Words are ordered by where they
// start; `slant` tips the lines for screens drawn at an angle (0 = flat).
function readingOrder(pixels, slant) {
  const key = (p) => `${p.x},${p.y}`
  const byKey = new Map(pixels.map((p) => [key(p), p]))
  const seen = new Set()
  const words = []
  for (const start of pixels) {
    if (seen.has(key(start))) continue
    // flood fill: collect every pixel touching this one (diagonals too)
    const word = []
    const stack = [start]
    seen.add(key(start))
    while (stack.length) {
      const p = stack.pop()
      word.push(p)
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const n = byKey.get(`${p.x + dx},${p.y + dy}`)
          if (n && !seen.has(key(n))) {
            seen.add(key(n))
            stack.push(n)
          }
        }
      }
    }
    word.sort((a, b) => a.x - b.x || a.y - b.y)    // left to right inside the word
    words.push(word)
  }
  // a tiny tilt (0.01) on flat screens makes words on the same row go left to right
  const tilt = slant || 0.01
  const wordKey = (w) => w[0].y - tilt * w[0].x
  words.sort((a, b) => wordKey(a) - wordKey(b))
  return words.flat()
}
