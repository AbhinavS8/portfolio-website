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
import topLeftTilted from '../assets/frame-parts/top-left-tilted-screen.png'
import rightTextScreens from '../assets/frame-parts/right-text-screens.png'
import farLeft from '../assets/frame-parts/far-left-screen.png'
import farRightGraph from '../assets/frame-parts/far-right-graph-screen.png'

export const frameParts = [
  { id: 'top-left-tilted',  src: topLeftTilted,  side: 'left',  x: -30, y: -22, w: 83, h: 48, enterFrom: 'top' },
  { id: 'right-text-screens', src: rightTextScreens, side: 'right', x: -12, y: -14, w: 67, h: 47, enterFrom: 'top' },
  { id: 'far-left',         src: farLeft,        side: 'left',  x: -37, yPercent: 45, w: 59, h: 79, enterFrom: 'left' },
  { id: 'far-right-graph',  src: farRightGraph,  side: 'right', x: -37, yPercent: 30, w: 59, h: 79, enterFrom: 'right' },
]
