// Cockpit pieces that sit on top of the frame, cropped from the blue cockpit art.
// Everything is in art pixels (the same pixels as dashboardv2.png), so App's
// `scale` turns them into screen pixels and they stay crisp.
//
//   side: which edge x is measured from ('left' or 'right'), so a part on the
//         right stays hugging the right edge however wide the window is
//   x, y: distance from that side / from the top. Negative = partly off-screen,
//         which makes the part look like it continues past the window.
//   yPercent: use instead of y to place the part's top at a % of the window's
//         height, so it stays at the same spot on the side when the window is resized.
//   w, h: the PNG's own size
//   enterFrom: the edge it slides in from on first load ('left', 'right', 'top'
//         or 'bottom'), usually the screen edge it's closest to. See intro.css.
//   writing: (optional) makes the screen look like it's being written on.
//         See WritingScreen.jsx. blank = the part with its text painted out,
//         ink = only the text/graph, mode = 'type' (text) or 'graph' (a pen
//         sweeping across), slant = how much the text lines tip down to the
//         right on a tilted screen, splitX = where two side-by-side screens
//         meet, so each types on its own. speed = ms per step (optional).
import topLeftTilted from '../assets/frame-parts/top-left-tilted-screen.png'
import rightTextScreens from '../assets/frame-parts/right-text-screens.png'
import farLeft from '../assets/frame-parts/far-left-screen.png'
import farRightGraph from '../assets/frame-parts/far-right-graph-screen.png'
// The "writing" layers, made from the PNGs above (blank screen + text only)
import topLeftTiltedBlank from '../assets/frame-parts/top-left-tilted-screen-blank.png'
import topLeftTiltedInk from '../assets/frame-parts/top-left-tilted-screen-ink.png'
import rightTextBlank from '../assets/frame-parts/right-text-screens-blank.png'
import rightTextInk from '../assets/frame-parts/right-text-screens-ink.png'
import farRightGraphBlank from '../assets/frame-parts/far-right-graph-screen-blank.png'
import farRightGraphInk from '../assets/frame-parts/far-right-graph-screen-ink.png'

export const frameParts = [
  { id: 'top-left-tilted',  src: topLeftTilted,  side: 'left',  x: -30, y: -22, w: 83, h: 48, enterFrom: 'top',
    writing: { blank: topLeftTiltedBlank, ink: topLeftTiltedInk, mode: 'type', slant: 0.55, speed: 70 } },
  { id: 'right-text-screens', src: rightTextScreens, side: 'right', x: -12, y: -14, w: 67, h: 47, enterFrom: 'top',
    writing: { blank: rightTextBlank, ink: rightTextInk, mode: 'type', splitX: 32 } },
  { id: 'far-left',         src: farLeft,        side: 'left',  x: -37, yPercent: 30, w: 59, h: 79, enterFrom: 'left' },
  { id: 'far-right-graph',  src: farRightGraph,  side: 'right', x: -37, yPercent: 20, w: 59, h: 79, enterFrom: 'right',
    writing: { blank: farRightGraphBlank, ink: farRightGraphInk, mode: 'graph' } },
]
